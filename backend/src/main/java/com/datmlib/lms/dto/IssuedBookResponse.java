package com.datmlib.lms.dto;

import com.datmlib.lms.entity.IssueStatus;
import java.math.BigDecimal;
import java.time.Instant;

public class IssuedBookResponse {

    private String id;
    private String bookId;
    private String bookTitle;
    private String author;
    private String studentId;
    private String studentName;
    private String rollNumber;
    private Instant issuedAt;
    private Instant dueAt;
    private Instant returnedAt;
    private BigDecimal fineAmount;
    private IssueStatus status;

    public IssuedBookResponse(String id, String bookId, String bookTitle, String author, String studentId, String studentName,
                              String rollNumber, Instant issuedAt, Instant dueAt, Instant returnedAt,
                              BigDecimal fineAmount, IssueStatus status) {
        this.id = id;
        this.bookId = bookId;
        this.bookTitle = bookTitle;
        this.author = author;
        this.studentId = studentId;
        this.studentName = studentName;
        this.rollNumber = rollNumber;
        this.issuedAt = issuedAt;
        this.dueAt = dueAt;
        this.returnedAt = returnedAt;
        this.fineAmount = fineAmount;
        this.status = status;
    }

    public String getId() { return id; }
    public String getBookId() { return bookId; }
    public String getBookTitle() { return bookTitle; }
    public String getAuthor() { return author; }
    public String getStudentId() { return studentId; }
    public String getStudentName() { return studentName; }
    public String getRollNumber() { return rollNumber; }
    public Instant getIssuedAt() { return issuedAt; }
    public Instant getDueAt() { return dueAt; }
    public Instant getReturnedAt() { return returnedAt; }
    public BigDecimal getFineAmount() { return fineAmount; }
    public IssueStatus getStatus() { return status; }
}
