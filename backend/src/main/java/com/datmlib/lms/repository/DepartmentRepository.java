package com.datmlib.lms.repository;

import com.datmlib.lms.entity.Department;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface DepartmentRepository extends MongoRepository<Department, String> {
    Optional<Department> findByCode(String code);
    boolean existsByCode(String code);
}
