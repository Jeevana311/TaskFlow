package com.taskflow.common;

import java.time.Instant;

public record ApiError(boolean success, int status, String message, Instant timestamp) {
    public static ApiError of(int status, String message) {
        return new ApiError(false, status, message, Instant.now());
    }
}
