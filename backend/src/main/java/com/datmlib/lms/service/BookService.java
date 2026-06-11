package com.datmlib.lms.service;

import com.datmlib.lms.dto.BookRequest;
import com.datmlib.lms.dto.DashboardStatsResponse;
import com.datmlib.lms.dto.IssueBookRequest;
import com.datmlib.lms.dto.IssuedBookResponse;
import com.datmlib.lms.dto.QuantityUpdateRequest;
import com.datmlib.lms.entity.Book;
import com.datmlib.lms.entity.BookReturn;
import com.datmlib.lms.entity.IssueStatus;
import com.datmlib.lms.entity.IssuedBook;
import com.datmlib.lms.entity.Role;
import com.datmlib.lms.entity.User;
import com.datmlib.lms.repository.BookRepository;
import com.datmlib.lms.repository.BookReturnRepository;
import com.datmlib.lms.repository.IssuedBookRepository;
import com.datmlib.lms.repository.UserRepository;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final IssuedBookRepository issuedBookRepository;
    private final BookReturnRepository bookReturnRepository;
    private final UserRepository userRepository;

    public BookService(BookRepository bookRepository, IssuedBookRepository issuedBookRepository,
            BookReturnRepository bookReturnRepository, UserRepository userRepository) {
        this.bookRepository = bookRepository;
        this.issuedBookRepository = issuedBookRepository;
        this.bookReturnRepository = bookReturnRepository;
        this.userRepository = userRepository;
    }

    public DashboardStatsResponse getDashboardStats() {
        List<Book> books = bookRepository.findAll();
        long availableCopies = books.stream().mapToLong(Book::getAvailableCopies).sum();
        long issuedBooks = issuedBookRepository.countByStatus(IssueStatus.ISSUED);
        long booksToReturn = issuedBookRepository.countByStatusAndDueAtBefore(IssueStatus.ISSUED, Instant.now());
        long pendingSubmissions = issuedBooks;
        return new DashboardStatsResponse(books.stream().filter(Book::isActive).count(), issuedBooks, booksToReturn,
                pendingSubmissions, availableCopies);
    }

    public List<Book> listBooks(String search, String departmentId, String semester, String categoryId) {
        String normalizedSearch = normalize(search);
        String normalizedDepartment = normalize(departmentId);
        String normalizedSemester = normalize(semester);
        String normalizedCategory = normalize(categoryId);

        return bookRepository.findAll().stream()
                .filter(Book::isActive)
                .filter(book -> isBlank(normalizedSearch)
                        || contains(book.getTitle(), normalizedSearch)
                        || contains(book.getAuthor(), normalizedSearch)
                        || contains(book.getIsbn(), normalizedSearch))
                .filter(book -> isBlank(normalizedDepartment)
                        || normalize(book.getDepartmentId()).equals(normalizedDepartment))
                .filter(book -> isBlank(normalizedSemester) || normalize(book.getSemester()).equals(normalizedSemester))
                .filter(book -> isBlank(normalizedCategory)
                        || normalize(book.getCategoryId()).equals(normalizedCategory))
                .sorted(Comparator.comparing(Book::getTitle, String.CASE_INSENSITIVE_ORDER))
                .toList();
    }

    public Book getBook(String id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Book not found"));
    }

    public Book createBook(BookRequest request) {
        ensureCopiesAreValid(request);
        bookRepository.findByIsbn(request.getIsbn()).ifPresent(book -> {
            throw new IllegalArgumentException("ISBN is already used by another book");
        });

        Book book = new Book();
        applyRequest(book, request);
        book.setActive(true);
        return bookRepository.save(book);
    }

    public Book updateBook(String id, BookRequest request) {
        ensureCopiesAreValid(request);
        Book book = getBook(id);
        int issuedCopies = Math.max(0, book.getTotalCopies() - book.getAvailableCopies());
        if (request.getTotalCopies() < issuedCopies) {
            throw new IllegalArgumentException("Total copies cannot be less than already issued copies");
        }
        bookRepository.findByIsbn(request.getIsbn()).ifPresent(existing -> {
            if (!existing.getId().equals(id)) {
                throw new IllegalArgumentException("ISBN is already used by another book");
            }
        });

        applyRequest(book, request);
        return bookRepository.save(book);
    }

    public void deleteBook(String id) {
        Book book = getBook(id);
        if (!issuedBookRepository.findByBookId(id).stream().filter(issue -> issue.getStatus() == IssueStatus.ISSUED)
                .toList().isEmpty()) {
            throw new IllegalArgumentException("Cannot delete a book while copies are issued");
        }
        book.setActive(false);
        bookRepository.save(book);
    }

    public Book updateQuantity(String id, QuantityUpdateRequest request) {
        if (request.getAvailableCopies() > request.getTotalCopies()) {
            throw new IllegalArgumentException("Available copies cannot be greater than total copies");
        }

        Book book = getBook(id);
        int issuedCopies = Math.max(0, book.getTotalCopies() - book.getAvailableCopies());
        if (request.getTotalCopies() < issuedCopies) {
            throw new IllegalArgumentException("Total copies cannot be less than already issued copies");
        }

        book.setTotalCopies(request.getTotalCopies());
        book.setAvailableCopies(request.getAvailableCopies());
        return bookRepository.save(book);
    }

    public IssuedBookResponse issueBook(IssueBookRequest request, String librarianEmail) {
        Book book = getBook(request.getBookId());
        if (book.getAvailableCopies() <= 0) {
            throw new IllegalArgumentException("No available copies for this book");
        }

        User student = userRepository.findByRollNumber(request.getRollNumber().trim())
                .orElseThrow(() -> new IllegalArgumentException("Student roll number not found"));
        if (student.getRole() != Role.STUDENT) {
            throw new IllegalArgumentException("Books can only be issued to student roll numbers");
        }
        if (student.isBlocked()) {
            throw new IllegalArgumentException("Student account is blocked");
        }

        IssuedBook issue = new IssuedBook();
        issue.setBookId(book.getId());
        issue.setStudentId(student.getId());
        issue.setIssuedBy(librarianEmail);
        issue.setIssuedAt(Instant.now());
        issue.setDueAt(Instant.now().plus(request.getDays(), ChronoUnit.DAYS));
        issue.setStatus(IssueStatus.ISSUED);

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);
        return toIssuedBookResponse(issuedBookRepository.save(issue));
    }

    public IssuedBookResponse returnBook(String issuedBookId, String librarianEmail) {
        IssuedBook issue = issuedBookRepository.findById(issuedBookId)
                .orElseThrow(() -> new IllegalArgumentException("Issued book not found"));
        if (issue.getStatus() == IssueStatus.RETURNED) {
            return toIssuedBookResponse(issue);
        }

        Book book = getBook(issue.getBookId());
        issue.setStatus(IssueStatus.RETURNED);
        issue.setReturnedAt(Instant.now());
        issuedBookRepository.save(issue);

        book.setAvailableCopies(Math.min(book.getTotalCopies(), book.getAvailableCopies() + 1));
        bookRepository.save(book);

        BookReturn bookReturn = new BookReturn();
        bookReturn.setIssuedBookId(issue.getId());
        bookReturn.setBookId(issue.getBookId());
        bookReturn.setStudentId(issue.getStudentId());
        bookReturn.setReturnedAt(issue.getReturnedAt());
        bookReturn.setFineAmount(issue.getFineAmount());
        bookReturn.setReceivedBy(librarianEmail);
        bookReturnRepository.save(bookReturn);

        return toIssuedBookResponse(issue);
    }

    public List<IssuedBookResponse> listIssuedBooks(String status) {

        String normalizedStatus = normalize(status);

        List<IssuedBook> issues = isBlank(normalizedStatus)
                ? issuedBookRepository.findAll()
                : issuedBookRepository.findByStatus(
                        IssueStatus.valueOf(
                                normalizedStatus.toUpperCase(Locale.ROOT)));

        issues.forEach(this::updateFine);

        return issues.stream()
                .sorted(
                        Comparator.comparing(
                                IssuedBook::getIssuedAt).reversed())
                .map(this::toIssuedBookResponse)
                .toList();
    }

    public List<IssuedBookResponse> listStudentIssuedBooks(String email) {

        User student = userRepository.findByEmail(email)
                .orElseThrow(
                        () -> new IllegalArgumentException("Student not found"));

        List<IssuedBook> issues = issuedBookRepository.findByStudentIdAndStatus(
                student.getId(),
                IssueStatus.ISSUED);

        issues.forEach(this::updateFine);

        return issues.stream()
                .sorted(
                        Comparator.comparing(
                                IssuedBook::getIssuedAt).reversed())
                .map(this::toIssuedBookResponse)
                .toList();
    }

    private void applyRequest(Book book, BookRequest request) {
        book.setTitle(request.getTitle().trim());
        book.setAuthor(request.getAuthor().trim());
        book.setIsbn(request.getIsbn().trim());
        book.setCategoryId(blankToNull(request.getCategoryId()));
        book.setDepartmentId(blankToNull(request.getDepartmentId()));
        book.setSemester(blankToNull(request.getSemester()));
        book.setTotalCopies(request.getTotalCopies());
        book.setAvailableCopies(request.getAvailableCopies());
    }

    private void ensureCopiesAreValid(BookRequest request) {
        if (request.getAvailableCopies() > request.getTotalCopies()) {
            throw new IllegalArgumentException("Available copies cannot be greater than total copies");
        }
    }

    private boolean contains(String value, String search) {
        return normalize(value).contains(search);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private IssuedBookResponse toIssuedBookResponse(IssuedBook issue) {
        Book book = bookRepository.findById(issue.getBookId()).orElse(null);
        User student = userRepository.findById(issue.getStudentId()).orElse(null);

        return new IssuedBookResponse(
                issue.getId(),
                issue.getBookId(),
                book == null ? "Deleted book" : book.getTitle(),
                book == null ? "" : book.getAuthor(),
                issue.getStudentId(),
                student == null ? "Unknown student" : student.getName(),
                student == null ? "" : student.getRollNumber(),
                issue.getIssuedAt(),
                issue.getDueAt(),
                issue.getReturnedAt(),
                issue.getFineAmount(),
                issue.getStatus());
    }

    private void updateFine(IssuedBook issue) {

        if (issue.getStatus() == IssueStatus.RETURNED) {
            return;
        }

        if (issue.getDueAt() == null) {
            return;
        }

        Instant now = Instant.now();

        if (now.isAfter(issue.getDueAt())) {

            long overdueDays = ChronoUnit.DAYS.between(
                    issue.getDueAt(),
                    now);

            if (overdueDays < 1) {
                overdueDays = 1;
            }

            issue.setFineAmount(
                    java.math.BigDecimal.valueOf(
                            overdueDays * 10L));

        } else {

            issue.setFineAmount(
                    java.math.BigDecimal.ZERO);
        }

        issuedBookRepository.save(issue);
    }
}
