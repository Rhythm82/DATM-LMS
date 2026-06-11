package com.datmlib.lms.repository;

import com.datmlib.lms.entity.BookReturn;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BookReturnRepository extends MongoRepository<BookReturn, String> {
    List<BookReturn> findByStudentId(String studentId);
    List<BookReturn> findByBookId(String bookId);
    List<BookReturn> findByIssuedBookId(String issuedBookId);
}
