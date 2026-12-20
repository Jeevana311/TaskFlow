package com.taskflow.task;

public record TaskStatistics(long total, long pending, long inProgress, long completed,
                             int completionPercentage) {}
