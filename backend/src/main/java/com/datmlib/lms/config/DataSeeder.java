package com.datmlib.lms.config;

import com.datmlib.lms.entity.Book;
import com.datmlib.lms.entity.Role;
import com.datmlib.lms.entity.User;
import com.datmlib.lms.repository.BookRepository;
import com.datmlib.lms.repository.UserRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, BookRepository bookRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedLibrarian();
        seedStudents();
        seedBooks();
    }

    private void seedLibrarian() {
        String librarianEmail = "librarian@datmlib.local";
        if (userRepository.existsByEmail(librarianEmail)) {
            return;
        }

        User librarian = new User();
        librarian.setName("DatmLib Librarian");
        librarian.setEmail(librarianEmail);
        librarian.setRollNumber("LIB001");
        librarian.setPassword(passwordEncoder.encode("librarian123"));
        librarian.setRole(Role.LIBRARIAN);
        librarian.setBlocked(false);
        userRepository.save(librarian);
    }

    private void seedStudents() {
        seedStudent("Aarav Sharma", "BCA5001", "aarav.student@datmlib.local");
        seedStudent("Priya Mehta", "BBA3001", "priya.student@datmlib.local");
    }

    private void seedStudent(String name, String rollNumber, String email) {
        if (userRepository.existsByEmail(email) || userRepository.existsByRollNumber(rollNumber)) {
            return;
        }

        User student = new User();
        student.setName(name);
        student.setEmail(email);
        student.setRollNumber(rollNumber);
        student.setPassword(passwordEncoder.encode("student123"));
        student.setRole(Role.STUDENT);
        student.setBlocked(false);
        userRepository.save(student);
    }

    private void seedBooks() {
        if (bookRepository.count() > 0) {
            return;
        }

        List<Book> books = List.of(
                book("Java Programming", "E. Balagurusamy", "DATM-BCA-001", "Coding", "BCA", "1", 8),
                book("Data Structures Using C", "Reema Thareja", "DATM-BCA-002", "Coding", "BCA", "2", 7),
                book("Database Management Systems", "Raghu Ramakrishnan", "DATM-BCA-003", "Coding", "BCA", "3", 6),
                book("Computer Networks", "Andrew S. Tanenbaum", "DATM-BCA-004", "Coding", "BCA", "4", 5),
                book("Web Development with React", "Alex Banks", "DATM-BCA-005", "Coding", "BCA", "5", 9),
                book("Software Engineering", "Roger S. Pressman", "DATM-BCA-006", "Coding", "BCA", "6", 4),
                book("Principles of Management", "P. C. Tripathi", "DATM-BBA-001", "Business", "BBA", "1", 10),
                book("Business Communication", "Meenakshi Raman", "DATM-BBA-002", "Business", "BBA", "2", 8),
                book("Marketing Management", "Philip Kotler", "DATM-BBA-003", "Business", "BBA", "3", 6),
                book("Financial Accounting", "S. N. Maheshwari", "DATM-BBA-004", "Business", "BBA", "4", 7)
        );
        bookRepository.saveAll(books);
    }

    private Book book(String title, String author, String isbn, String category, String department, String semester, int copies) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        book.setIsbn(isbn);
        book.setCategoryId(category);
        book.setDepartmentId(department);
        book.setSemester(semester);
        book.setTotalCopies(copies);
        book.setAvailableCopies(copies);
        book.setActive(true);
        return book;
    }
}
