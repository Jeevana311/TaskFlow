package com.taskflow.auth;

public record AuthResponse(boolean success, String message, String token, UserResponse user) {}
