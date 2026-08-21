# Major Project 3 — College Placement Management System 🚀

A full-fledged backend REST API system built with **Spring Boot**, **Spring Data JPA**, and **MySQL** for managing college placement details across multiple entities: **Placement Students**, **Companies**, and **Placement Drives**.

---

## 📌 Technology Stack

- **Backend Framework**: Spring Boot 3.2.5
- **Language**: Java 21
- **ORM / Persistence**: Spring Data JPA / Hibernate
- **Database**: MySQL Server 8.0 (`placement_db`)
- **Build Tool**: Maven / Maven Wrapper
- **API Testing**: Postman Collection

---

## 📁 Required Project Structure

```
c:/Users/sumuk/OneDrive/Desktop/Project3/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/placement/
│   │   │       ├── PlacementApplication.java
│   │   │       ├── PlacementStudent.java
│   │   │       ├── PlacementStudentRepository.java
│   │   │       ├── PlacementStudentController.java
│   │   │       ├── Company.java
│   │   │       ├── CompanyRepository.java
│   │   │       ├── CompanyController.java
│   │   │       ├── PlacementDrive.java
│   │   │       ├── PlacementDriveRepository.java
│   │   │       ├── PlacementDriveController.java
│   │   │       └── DataInitializer.java
│   │   └── resources/
│   │       └── application.properties
├── College_Placement_Management_System.postman_collection.json
├── pom.xml
└── README.md
```

---

## 🗄️ Entities & MySQL Database Tables

The application automatically creates 3 tables in MySQL (`placement_db`):

### 1. `placement_students`
| Field | Data Type | Key / Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | `int` | `@Id`, Auto Increment | Student Unique ID |
| `name` | `String` | | Full Name |
| `email` | `String` | | Email Address |
| `phoneNumber` | `String` | | Contact Phone Number |
| `department` | `String` | | Academic Department (e.g. CSBS, CSE) |
| `cgpa` | `double` | | Cumulative Grade Point Average |
| `graduationYear` | `int` | | Passing Year |

### 2. `companies`
| Field | Data Type | Key / Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | `int` | `@Id`, Auto Increment | Company Unique ID |
| `name` | `String` | | Company Name |
| `email` | `String` | | HR / Contact Email |
| `location` | `String` | | Office Location |
| `packageOffered` | `double` | | Salary Package (LPA) |
| `jobRole` | `String` | | Role offered |

### 3. `placement_drives`
| Field | Data Type | Key / Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | `int` | `@Id`, Auto Increment | Drive Unique ID |
| `companyName` | `String` | | Participating Company |
| `driveDate` | `String` | | Date of Drive (YYYY-MM-DD) |
| `jobRole` | `String` | | Targeted Job Role |
| `eligibilityCGPA` | `double` | | Minimum required CGPA |
| `location` | `String` | | Drive Location |

---

## 🌐 Total REST APIs (6 Endpoints)

| Module | Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- | :--- |
| **Students** | `GET` | `/placement/students` | Retrieve all placement students | N/A |
| **Students** | `POST` | `/placement/students` | Register a new student | JSON Payload |
| **Companies** | `GET` | `/placement/companies` | Retrieve all registered companies | N/A |
| **Companies** | `POST` | `/placement/companies` | Add a new company | JSON Payload |
| **Drives** | `GET` | `/placement/drives` | Retrieve all placement drives | N/A |
| **Drives** | `POST` | `/placement/drives` | Schedule a new placement drive | JSON Payload |

---

## 💡 Example Request & Response Payloads

### 1. Placement Student
**POST** `/placement/students`
```json
{
    "name": "Arun",
    "email": "arun@gmail.com",
    "phoneNumber": "9876543210",
    "department": "CSBS",
    "cgpa": 8.7,
    "graduationYear": 2027
}
```

### 2. Company
**POST** `/placement/companies`
```json
{
    "name": "ABC Technologies",
    "email": "hr@abc.com",
    "location": "Bangalore",
    "packageOffered": 6.5,
    "jobRole": "Java Developer"
}
```

### 3. Placement Drive
**POST** `/placement/drives`
```json
{
    "companyName": "ABC Technologies",
    "driveDate": "2026-09-10",
    "jobRole": "Java Developer",
    "eligibilityCGPA": 7.5,
    "location": "Bangalore"
}
```

---

## ⚙️ How to Setup & Run

### 1. Prerequisites
- Java 17 or Java 21 installed.
- MySQL Server 8.0+ running on `localhost:3306`.
- Postman (for API testing).

### 2. MySQL Configuration
The backend reads database configuration from environment variables. Configure these variables in your local shell before starting Spring Boot:
```properties
DB_URL=jdbc:mysql://localhost:3306/placement_db?createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```
Replace the placeholder username and password with your local MySQL credentials. Do not commit local `.env` files or real credentials.

On Windows PowerShell, for example:
```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/placement_db?createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC"
$env:DB_USERNAME = "your_mysql_username"
$env:DB_PASSWORD = "your_mysql_password"
```

The application keeps the existing database name, `placement_db`, and uses the required variables in `src/main/resources/application.properties`:
```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

### 3. Build & Run Application
From the project root directory, execute:
```bash
# Using Maven Wrapper (or installed 'mvn')
mvn spring-boot:run
```

Upon startup, `DataInitializer` will automatically seed **20 Students**, **5 Companies**, and **5 Placement Drives** into MySQL if the tables are empty!

---

## 📮 Postman Collection Setup

Import `College_Placement_Management_System.postman_collection.json` directly into Postman:

```
College Placement Management System
│
├── Students
│   ├── Get All Students
│   └── Add Student
│
├── Companies
│   ├── Get All Companies
│   └── Add Company
│
└── Placement Drives
    ├── Get All Drives
    └── Add Drive
```

---

## 🎯 Final Project Challenge (Student Assignment Prompt)

For evaluating students, provide them with this challenge statement:

> **Assignment Requirement:**
> Develop a **College Placement Management REST API** using Spring Boot, Spring Data JPA, and MySQL. The application must manage **students**, **companies**, and **placement drives**. Each module should have an Entity, Repository, and Controller. Implement `GET` APIs to retrieve records and `POST` APIs to add records. All `POST` requests must accept data using `@RequestBody` and store the information in MySQL.
>
> **Recommended Workflow for Students:**
> Entity Design ➔ Repository ➔ Controller ➔ GET API ➔ POST API ➔ Postman Testing ➔ MySQL Verification
