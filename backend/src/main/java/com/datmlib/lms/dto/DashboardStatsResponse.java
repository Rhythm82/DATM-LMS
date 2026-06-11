package com.datmlib.lms.dto;

public class DashboardStatsResponse {

    private long totalBooks;
    private long issuedBooks;
    private long booksToReturn;
    private long pendingSubmissions;
    private long availableCopies;

    public DashboardStatsResponse(long totalBooks, long issuedBooks, long booksToReturn, long pendingSubmissions, long availableCopies) {
        this.totalBooks = totalBooks;
        this.issuedBooks = issuedBooks;
        this.booksToReturn = booksToReturn;
        this.pendingSubmissions = pendingSubmissions;
        this.availableCopies = availableCopies;
    }

    public long getTotalBooks() {
        return totalBooks;
    }

    public void setTotalBooks(long totalBooks) {
        this.totalBooks = totalBooks;
    }

    public long getIssuedBooks() {
        return issuedBooks;
    }

    public void setIssuedBooks(long issuedBooks) {
        this.issuedBooks = issuedBooks;
    }

    public long getBooksToReturn() {
        return booksToReturn;
    }

    public void setBooksToReturn(long booksToReturn) {
        this.booksToReturn = booksToReturn;
    }

    public long getPendingSubmissions() {
        return pendingSubmissions;
    }

    public void setPendingSubmissions(long pendingSubmissions) {
        this.pendingSubmissions = pendingSubmissions;
    }

    public long getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(long availableCopies) {
        this.availableCopies = availableCopies;
    }
}
