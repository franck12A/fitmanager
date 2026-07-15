package com.fitmanager.dto;

public record ApiResponse<T>(String message, T data) {
}
