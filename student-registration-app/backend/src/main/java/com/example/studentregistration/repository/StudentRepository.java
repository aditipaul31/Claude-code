package com.example.studentregistration.repository;

import com.example.studentregistration.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByOwnerUsername(String ownerUsername);
}
