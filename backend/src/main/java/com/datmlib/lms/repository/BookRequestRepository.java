package com.datmlib.lms.repository;

import com.datmlib.lms.entity.BookRequest;
import com.datmlib.lms.entity.RequestStatus;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BookRequestRepository extends MongoRepository<BookRequest, String> {
    List<BookRequest> findByStudentId(String studentId);
    List<BookRequest> findByBookId(String bookId);
    List<BookRequest> findByStatus(RequestStatus status);
}
