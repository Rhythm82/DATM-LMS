package com.datmlib.lms.controller;

import com.datmlib.lms.dto.IssuedBookResponse;
import com.datmlib.lms.service.BookService;
import java.security.Principal;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/student")
@PreAuthorize("hasRole('STUDENT')")
public class StudentController {

    private final BookService bookService;

    public StudentController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/issued-books")
    public List<IssuedBookResponse> getMyIssuedBooks(Principal principal) {
        return bookService.listStudentIssuedBooks(principal.getName());
    }
}
