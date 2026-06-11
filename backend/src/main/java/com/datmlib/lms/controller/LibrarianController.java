package com.datmlib.lms.controller;

import com.datmlib.lms.dto.BookRequest;
import com.datmlib.lms.dto.DashboardStatsResponse;
import com.datmlib.lms.dto.IssueBookRequest;
import com.datmlib.lms.dto.IssuedBookResponse;
import com.datmlib.lms.dto.QuantityUpdateRequest;
import com.datmlib.lms.entity.Book;
import com.datmlib.lms.service.BookService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/librarian")
@PreAuthorize("hasAnyRole('LIBRARIAN', 'ADMIN')")
public class LibrarianController {

    private final BookService bookService;

    public LibrarianController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/dashboard/stats")
    public DashboardStatsResponse getDashboardStats() {
        return bookService.getDashboardStats();
    }

    @GetMapping("/books")
    public List<Book> listBooks(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String departmentId,
            @RequestParam(required = false) String semester,
            @RequestParam(required = false) String categoryId
    ) {
        return bookService.listBooks(search, departmentId, semester, categoryId);
    }

    @GetMapping("/books/{id}")
    public Book getBook(@PathVariable String id) {
        return bookService.getBook(id);
    }

    @PostMapping("/books")
    @ResponseStatus(HttpStatus.CREATED)
    public Book createBook(@Valid @RequestBody BookRequest request) {
        return bookService.createBook(request);
    }

    @PutMapping("/books/{id}")
    public Book updateBook(@PathVariable String id, @Valid @RequestBody BookRequest request) {
        return bookService.updateBook(id, request);
    }

    @PutMapping("/books/{id}/quantity")
    public Book updateQuantity(@PathVariable String id, @Valid @RequestBody QuantityUpdateRequest request) {
        return bookService.updateQuantity(id, request);
    }

    @DeleteMapping("/books/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBook(@PathVariable String id) {
        bookService.deleteBook(id);
    }

    @GetMapping("/issued-books")
    public List<IssuedBookResponse> listIssuedBooks(@RequestParam(required = false) String status) {
        return bookService.listIssuedBooks(status);
    }

    @PostMapping("/issued-books")
    @ResponseStatus(HttpStatus.CREATED)
    public IssuedBookResponse issueBook(@Valid @RequestBody IssueBookRequest request, Principal principal) {
        return bookService.issueBook(request, principal.getName());
    }

    @PostMapping("/issued-books/{id}/return")
    public IssuedBookResponse returnBook(@PathVariable String id, Principal principal) {
        return bookService.returnBook(id, principal.getName());
    }
}
