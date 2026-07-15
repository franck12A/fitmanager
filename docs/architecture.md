# FitManager Architecture

## Overview
FitManager is a modular platform for gym management with a clean backend/frontend split.

## Proposed architecture
- Backend: Spring Boot 3, Java 21, layered architecture with controllers, services, repositories, DTOs, mappers and security.
- Frontend: React + TypeScript + Vite + Tailwind CSS with feature-based organization.
- Infrastructure: PostgreSQL as the persistence layer and Docker Compose for local development.

## Principles
- Clear separation of concerns.
- Dependency inversion through interfaces and service abstractions.
- Validation and centralized error handling.
- Extensible structure without premature complexity.
