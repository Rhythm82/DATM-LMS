package com.datmlib.lms.repository;

import com.datmlib.lms.entity.IssueStatus;
import com.datmlib.lms.entity.IssuedBook;
import java.time.Instant;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface IssuedBookRepository extends MongoRepository<IssuedBook, String> {
    List<IssuedBook> findByStudentId(String studentId);
    List<IssuedBook> findByBookId(String bookId);
    List<IssuedBook> findByStatus(IssueStatus status);
    List<IssuedBook> findByStudentIdAndStatus(String studentId, IssueStatus status);
    long countByStatus(IssueStatus status);
    long countByStatusAndDueAtBefore(IssueStatus status, Instant dueAt);
}
