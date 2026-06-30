package com.example.studentregistration.entity;

/**
 * Application roles used for RBAC.
 * ADMIN   - full access to every endpoint and feature.
 * STUDENT - limited access (register, login, home).
 */
public enum Role {
    ADMIN,
    STUDENT
}
