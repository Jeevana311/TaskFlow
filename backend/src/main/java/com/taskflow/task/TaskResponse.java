package com.taskflow.task;

import java.time.Instant;
import java.time.LocalDate;

public record TaskResponse(
    Long id,
    String title,
    String description,
    String category,
    String priority,
    String status,
    LocalDate deadline,
    Instant createdAt,
    Instant updatedAt
) {
    public static TaskResponse from(Task task) {
        return new TaskResponse(task.getId(), task.getTitle(), task.getDescription(),
            task.getCategory(), task.getPriority(), task.getStatus(), task.getDeadline(),
            task.getCreatedAt(), task.getUpdatedAt());
    }
}
