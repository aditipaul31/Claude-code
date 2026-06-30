package com.example.studentregistration.service;

import com.example.studentregistration.dto.StudentDto;
import com.example.studentregistration.entity.Student;
import com.example.studentregistration.repository.StudentRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Student not found with id " + id));
    }

    public Student create(StudentDto dto, String ownerUsername) {
        Student student = new Student();
        apply(student, dto);
        student.setOwnerUsername(ownerUsername);
        return studentRepository.save(student);
    }

    public Student update(Long id, StudentDto dto) {
        Student student = findById(id);
        apply(student, dto);
        return studentRepository.save(student);
    }

    public void delete(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new EntityNotFoundException("Student not found with id " + id);
        }
        studentRepository.deleteById(id);
    }

    private void apply(Student student, StudentDto dto) {
        student.setFirstName(dto.getFirstName());
        student.setLastName(dto.getLastName());
        student.setEmail(dto.getEmail());
        student.setPhone(dto.getPhone());
        student.setCourse(dto.getCourse());
        student.setEnrollmentYear(dto.getEnrollmentYear());
    }
}
