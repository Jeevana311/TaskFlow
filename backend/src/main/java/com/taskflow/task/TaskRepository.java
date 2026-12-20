package com.taskflow.task;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findAllByUserEmailOrderByCreatedAtDesc(String email);
    Optional<Task> findByIdAndUserEmail(Long id, String email);
    long countByUserEmail(String email);
    long countByUserEmailAndStatus(String email, String status);
}
