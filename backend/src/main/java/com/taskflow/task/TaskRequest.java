package com.taskflow.task;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record TaskRequest(
    @NotBlank @Size(max = 200) String title,
    @Size(max = 10000) String description,
    @NotBlank @Pattern(regexp = "INTERNSHIP|COLLEGE|PLACEMENT|PERSONAL|OTHER",
        message = "Category must be a supported task category") String category,
    @NotBlank @Pattern(regexp = "LOW|MEDIUM|HIGH",
        message = "Priority must be LOW, MEDIUM, or HIGH") String priority,
    @NotBlank @Pattern(regexp = "PENDING|IN_PROGRESS|COMPLETED",
        message = "Status must be PENDING, IN_PROGRESS, or COMPLETED") String status,
    @NotNull LocalDate deadline
) {}
