# Employee Management System

A full-stack Employee Management System developed using React, Spring Boot, MySQL, and Docker.

## Features

* Employee Management (Add, Update, Delete, View)
* Department Management
* Employee-Department Relationship Mapping
* REST APIs using Spring Boot
* Spring Security Basic Authentication
* Responsive React Frontend
* Dockerized Backend, Frontend, and Database
* Persistent Database Storage using Docker Volumes

## Tech Stack

### Frontend

* React
* Vite
* Axios
* Tailwind CSS

### Backend

* Spring Boot
* Spring Data JPA
* Spring Security
* Hibernate

### Database

* MySQL

### DevOps

* Docker
* Docker Compose

## Project Structure

Employee-Management-System

├── Backend/

│ ├── Dockerfile

│ └── Spring Boot Application

├── Frontend/

│ ├── Dockerfile

│ ├── nginx.conf

│ └── React Application

└── docker-compose.yml

## Running the Application

### Prerequisites

* Docker Desktop
* Git

### Clone Repository

```bash
git clone https://github.com/akashknnp/EmployeManagementSystem.git
cd Employee-Management-System
```

### Start Application

```bash
docker compose up
```

### Access Application

Frontend:

http://localhost:3000

Backend:

http://localhost:9090

## Security

Spring Security Basic Authentication is enabled.

Default Credentials:

Username: akash

Password: akash@303

## Docker Setup

The application runs using three containers:

* React Frontend Container
* Spring Boot Backend Container
* MySQL Database Container

Database persistence is achieved using Docker Volumes.

## Learning Outcomes

* Full Stack Development
* REST API Development
* Spring Security
* Docker Containerization
* Docker Compose Orchestration
* Database Persistence using Volumes
  
