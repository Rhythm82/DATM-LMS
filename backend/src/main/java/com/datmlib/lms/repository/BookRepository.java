package com.datmlib.lms.repository;

import com.datmlib.lms.entity.Book;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BookRepository extends MongoRepository<Book, String> {
    Optional<Book> findByIsbn(String isbn);
    List<Book> findByDepartmentId(String departmentId);
    List<Book> findByCategoryId(String categoryId);
    long countByActiveTrue();
}
