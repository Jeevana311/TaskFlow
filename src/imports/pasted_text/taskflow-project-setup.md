FULL-STACK DEVELOPER ASSESSMENT PROJECT

TaskFlow – Student Task Management System

Build a complete, modern, production-style full-stack web application called:

TaskFlow – Student Task Management System

Tagline:

Plan. Track. Complete.

This project is a full-stack developer assessment.

The application must demonstrate:

- Modern React frontend
- Java Spring Boot backend
- REST API development
- MySQL database
- JWT authentication
- Spring Security
- CRUD operations
- User authorization
- Database relationships
- Form validation
- Search
- Filtering
- Sorting
- Dashboard statistics
- Responsive UI
- Professional project architecture

Do NOT create a frontend-only mockup.

Every feature must connect to the real backend and database.

---

1. TECHNOLOGY STACK

Frontend

Use:

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Axios
- React Router DOM
- React Icons

Do NOT use TypeScript.

Use JavaScript with JSX.

---

2. BACKEND

Use:

- Java 17+
- Spring Boot 3.x
- Spring Web
- Spring Data JPA
- Hibernate
- Spring Security
- JWT
- Jakarta Bean Validation
- Maven

---

3. DATABASE

Use:

- MySQL 8+

Database:

taskflow_db

Use JPA/Hibernate for database operations.

Do not hardcode database credentials.

---

4. APPLICATION PURPOSE

TaskFlow allows students to manage their internship, academic, placement, and personal tasks.

Example student tasks:

- Build Login API
- Design Database
- Create React Dashboard
- Complete Internship Documentation
- Deploy Application

Each task must contain:

- Title
- Description
- Category
- Priority
- Status
- Deadline
- Created date
- Updated date
- User/Owner

---

5. TASK PRIORITIES

Use:

LOW

MEDIUM

HIGH

---

6. TASK STATUS

Use:

PENDING

IN_PROGRESS

COMPLETED

---

7. TASK CATEGORIES

Use:

INTERNSHIP

COLLEGE

PLACEMENT

PERSONAL

OTHER

---

8. PROJECT STRUCTURE

Create:

TaskFlow/

├── backend/

│   ├── pom.xml
│   └── src/main/java/com/taskflow/
│
│       ├── TaskFlowApplication.java
│       │
│       ├── config/
│       │   ├── SecurityConfig.java
│       │   └── CorsConfig.java
│       │
│       ├── controller/
│       │   ├── AuthController.java
│       │   ├── TaskController.java
│       │   └── UserController.java
│       │
│       ├── dto/
│       │   ├── RegisterRequest.java
│       │   ├── LoginRequest.java
│       │   ├── AuthResponse.java
│       │   ├── TaskRequest.java
│       │   └── UserResponse.java
│       │
│       ├── entity/
│       │   ├── User.java
│       │   └── Task.java
│       │
│       ├── repository/
│       │   ├── UserRepository.java
│       │   └── TaskRepository.java
│       │
│       ├── service/
│       │   ├── AuthService.java
│       │   ├── TaskService.java
│       │   └── UserService.java
│       │
│       ├── security/
│       │   ├── JwtService.java
│       │   ├── JwtAuthenticationFilter.java
│       │   └── CustomUserDetailsService.java
│       │
│       ├── exception/
│       │   ├── GlobalExceptionHandler.java
│       │   ├── ResourceNotFoundException.java
│       │   └── UnauthorizedException.java
│       │
│       └── enums/
│           ├── Priority.java
│           ├── Status.java
│           └── Category.java
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   │
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       │
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── TaskCard.jsx
│       │   ├── TaskTable.jsx
│       │   ├── TaskForm.jsx
│       │   ├── DashboardCard.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── PriorityBadge.jsx
│       │   ├── LoadingSpinner.jsx
│       │   ├── EmptyState.jsx
│       │   └── ConfirmModal.jsx
│       │
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Tasks.jsx
│       │   ├── CreateTask.jsx
│       │   ├── EditTask.jsx
│       │   ├── TaskDetails.jsx
│       │   ├── Profile.jsx
│       │   └── NotFound.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── services/
│       │   ├── api.js
│       │   ├── authService.js
│       │   └── taskService.js
│       │
│       ├── utils/
│       │   ├── dateUtils.js
│       │   └── authUtils.js
│       │
│       └── styles/
│           ├── global.css
│           ├── auth.css
│           ├── dashboard.css
│           └── tasks.css
│
├── database/
│   └── schema.sql
│
├── README.md
└── .gitignore

Keep frontend and backend completely separated.

---

9. DATABASE DESIGN

Create User entity.

User

Fields:

id

fullName

email

password

createdAt

Relationship:

One User → Many Tasks

---

Create Task entity.

Task

Fields:

id

title

description

category

priority

status

deadline

createdAt

updatedAt

user_id

Relationship:

Many Tasks → One User

Use:

@ManyToOne

Do not allow the frontend to choose the owner.

The backend must determine the logged-in user from the JWT.

---

10. PASSWORD SECURITY

Never store plain-text passwords.

Use:

BCryptPasswordEncoder

Store only the hashed password.

Never return password through an API.

---

11. REGISTRATION API

Create:

POST /api/auth/register

Request:

{
"fullName": "John Doe",
"email": "john@example.com",
"password": "password123"
}

Validate:

- Name required
- Valid email
- Unique email
- Password minimum 6 characters
- Password required

Response:

{
"success": true,
"message": "Registration successful"
}

---

12. LOGIN API

Create:

POST /api/auth/login

Request:

{
"email": "john@example.com",
"password": "password123"
}

Generate JWT after successful authentication.

Response:

{
"success": true,
"message": "Login successful",
"token": "...",
"user": {
"id": 1,
"fullName": "John Doe",
"email": "john@example.com"
}
}

Never return password.

---

13. JWT SECURITY

Implement:

- JwtService
- JwtAuthenticationFilter
- CustomUserDetailsService
- SecurityConfig

Protected API requests must use:

Authorization: Bearer <JWT>

Public:

POST /api/auth/register

POST /api/auth/login

Protected:

/api/tasks/**

/api/users/**

---

14. USER AUTHORIZATION

This is mandatory.

Each user must only see their own tasks.

Example:

User A:

Task 1

Task 2

User B:

Task 3

User B must never see:

Task 1

Task 2

User B must also not be able to edit or delete User A's tasks.

Return:

403 Forbidden

or

404 Not Found.

Never expose another user's data.

---

15. TASK APIs

Create:

GET /api/tasks

GET /api/tasks/{id}

POST /api/tasks

PUT /api/tasks/{id}

DELETE /api/tasks/{id}

GET /api/tasks/statistics

All require authentication.

---

16. CREATE TASK

POST:

/api/tasks

Request:

{
"title": "Build Login API",
"description": "Create JWT authentication API",
"category": "INTERNSHIP",
"priority": "HIGH",
"status": "PENDING",
"deadline": "2026-08-15"
}

The backend must automatically attach the authenticated user.

---

17. GET TASKS

GET:

/api/tasks

Return only the logged-in user's tasks.

---

18. UPDATE TASK

PUT:

/api/tasks/{id}

Allow:

- Title
- Description
- Category
- Priority
- Status
- Deadline

Do not allow ownership changes.

Update updatedAt automatically.

---

19. DELETE TASK

DELETE:

/api/tasks/{id}

Only the task owner can delete.

Return:

{
"success": true,
"message": "Task deleted successfully"
}

---

20. STATISTICS API

Create:

GET /api/tasks/statistics

Return:

{
"total": 10,
"pending": 3,
"inProgress": 2,
"completed": 5,
"completionPercentage": 50
}

Calculate dynamically from the database.

---

21. REACT APPLICATION

Use React with Vite.

Use React Router for navigation.

Routes:

/login

/register

/dashboard

/tasks

/tasks/new

/tasks/:id

/tasks/:id/edit

/profile

Use ProtectedRoute for protected pages.

---

22. LOGIN PAGE

Create a beautiful modern login page.

Layout:

Left side:

TaskFlow branding.

Text:

"Organize your work. Achieve your goals."

Right side:

Login card.

Fields:

Email

Password

Login button

Add:

"Don't have an account? Create one"

Use attractive responsive styling.

On successful login:

- Store JWT
- Store user information
- Redirect to Dashboard

---

23. REGISTER PAGE

Create a beautiful registration page.

Fields:

Full Name

Email

Password

Confirm Password

Button:

Create Account

Show validation errors clearly.

After successful registration:

Redirect to Login.

---

24. DASHBOARD

Create a modern SaaS-style dashboard.

Layout:

Sidebar

Top navigation

Main content

Dashboard cards

Charts/progress

Upcoming deadlines

Recent tasks

---

25. DASHBOARD HEADER

Display:

Good morning, [Student Name] 👋

Subtitle:

"Here's what's happening with your tasks today."

---

26. STATISTICS CARDS

Create four attractive cards:

Total Tasks

Show total task count.

Pending

Show pending count.

In Progress

Show in-progress count.

Completed

Show completed count.

Each card should have:

- Icon
- Number
- Label
- Subtle hover effect

---

27. PROGRESS SECTION

Create:

Task Completion

Display:

Completed / Total

Example:

5 / 10

Progress:

50%

Use an animated Bootstrap progress bar or custom CSS progress bar.

---

28. UPCOMING DEADLINES

Display tasks sorted by nearest deadline.

Show:

Task title

Priority

Deadline

Status

If deadline is within 2 days:

DUE SOON

If deadline has passed and status is not COMPLETED:

OVERDUE

Completed tasks are never overdue.

---

29. RECENT TASKS

Show latest 5 tasks.

Columns:

Task

Priority

Status

Deadline

Action

Button:

View

---

30. TASKS PAGE

Create a professional task management page.

Header:

My Tasks

Subtitle:

"Manage and track all your tasks."

Button:

+ Add Task

---

31. SEARCH

Add search bar:

Search tasks...

Search by:

- title
- description
- category

Search results should update dynamically.

---

32. FILTERS

Add:

Status filter

Priority filter

Category filter

Example:

Status:

All

Pending

In Progress

Completed

Priority:

All

Low

Medium

High

Category:

All

Internship

College

Placement

Personal

Other

Filters must work together.

---

33. SORTING

Allow:

Sort by:

Deadline

Priority

Created Date

Title

Order:

Ascending

Descending

---

34. TASK DISPLAY

On desktop:

Display tasks in a professional table.

Columns:

Task

Category

Priority

Status

Deadline

Actions

On mobile:

Convert to responsive task cards.

---

35. TASK CARD

Each task card should display:

Title

Short description

Category badge

Priority badge

Status badge

Deadline

Action buttons

Actions:

View

Edit

Delete

---

36. CREATE TASK PAGE

Create a professional form.

Fields:

Task title

Description

Category

Priority

Status

Deadline

Button:

Create Task

Button:

Cancel

Default status:

Pending.

After creation:

Show toast:

"Task created successfully."

Navigate to Tasks.

---

37. EDIT TASK

Load existing task.

Populate form.

Allow editing.

Submit:

PUT /api/tasks/{id}

Show:

"Task updated successfully."

Navigate back to Tasks.

---

38. TASK DETAILS

Create a detailed task view.

Display:

Task title

Description

Category

Priority

Status

Deadline

Created date

Updated date

Buttons:

Edit Task

Delete Task

Back to Tasks

---

39. DELETE MODAL

When Delete is clicked:

Show a modern confirmation modal.

Text:

"Delete this task?"

"Are you sure you want to permanently delete this task?"

Buttons:

Cancel

Delete Task

After deletion:

Show toast:

"Task deleted successfully."

---

40. STATUS BADGES

Use attractive badges.

PENDING

IN PROGRESS

COMPLETED

Make them visually different.

---

41. PRIORITY BADGES

Use:

LOW

MEDIUM

HIGH

High priority should be visually prominent.

---

42. DEADLINE STATUS

Display:

Normal

Due Soon

Overdue

Completed

Example:

Build Login API

HIGH

IN PROGRESS

Due Soon • Aug 15, 2026

---

43. SIDEBAR

Create a modern dashboard sidebar.

Logo:

TaskFlow

Navigation:

Dashboard

Tasks

Add Task

Profile

Logout

Include icons using React Icons.

Sidebar should collapse on mobile.

---

44. PROFILE PAGE

Display:

Profile

Full Name

Email

Account Created

Task Statistics

Total Tasks

Completed

Pending

In Progress

Do not display password.

---

45. NAVBAR

Create a top navigation bar.

Display:

TaskFlow

Search if appropriate

Student name

Profile icon

Logout

On mobile, provide a menu button.

---

46. AUTH CONTEXT

Create:

AuthContext.jsx

Manage:

- Current user
- JWT token
- Login
- Logout
- Authentication state

On application load:

Check whether valid authentication information exists.

If not authenticated:

Protected pages redirect to Login.

---

47. AXIOS CONFIGURATION

Create:

services/api.js

Set backend base URL:

http://localhost:8080/api

Configure Axios.

Automatically attach:

Authorization: Bearer <token>

to protected requests.

Use an Axios interceptor if appropriate.

If API returns 401:

Clear authentication and redirect to Login.

---

48. LOADING STATES

Create reusable LoadingSpinner component.

Display appropriate loading states:

Loading...

Logging in...

Creating task...

Updating task...

Deleting task...

Loading dashboard...

Do not freeze the interface.

---

49. EMPTY STATES

If there are no tasks:

Display an attractive empty state.

Example:

"No tasks yet"

"Create your first task and start tracking your progress."

Button:

+ Create Task

---

50. TOAST NOTIFICATIONS

Use attractive toast notifications.

Examples:

Registration successful

Login successful

Task created successfully

Task updated successfully

Task deleted successfully

Logout successful

Show errors clearly.

---

51. RESPONSIVE DESIGN

The UI must work on:

Desktop

Laptop

Tablet

Mobile

Test approximately:

1920px

1366px

768px

375px

On mobile:

- Sidebar becomes a drawer
- Tables become cards
- Forms become single-column
- Dashboard cards stack
- Navbar becomes responsive

---

52. UI DESIGN SYSTEM

Use a modern SaaS dashboard aesthetic.

Primary color:

#0FA7A0

Supporting colors:

White

Light gray

Dark text

Use:

- 12px–16px border radius
- Soft shadows
- Clean cards
- Consistent spacing
- Modern buttons
- Smooth hover effects
- Professional typography

Do not make the interface overly colorful.

The result should look like a real startup product.

---

53. LANDING PAGE

Create an attractive public landing page.

Display:

TaskFlow

"Manage your tasks. Track your progress. Achieve your goals."

Buttons:

Get Started

Login

Features:

Task Management

Progress Tracking

Deadline Management

Secure Authentication

Responsive Dashboard

If appropriate, redirect Get Started to Register.

---

54. FORM VALIDATION

Frontend validation:

- Required fields
- Valid email
- Password minimum 6 characters
- Confirm password
- Task title
- Deadline

Backend validation must also be implemented.

Never trust only frontend validation.

---

55. BACKEND VALIDATION

Use Jakarta Bean Validation.

Use:

@NotBlank

@NotNull

@Email

@Size

Validate enum values.

Return clean validation errors.

---

56. ERROR HANDLING

Create:

GlobalExceptionHandler.java

Handle:

ValidationException

ResourceNotFoundException

AuthenticationException

AccessDeniedException

Database errors

Unexpected exceptions

Return:

{
"success": false,
"message": "Task not found"
}

Never expose stack traces.

---

57. HTTP STATUS CODES

Use:

200 OK

201 CREATED

400 BAD REQUEST

401 UNAUTHORIZED

403 FORBIDDEN

404 NOT FOUND

409 CONFLICT

500 INTERNAL SERVER ERROR

---

58. CORS

Configure Spring Boot CORS.

Allow the React development server.

Example:

http://localhost:5173

Do not leave production CORS completely unrestricted.

---

59. ENVIRONMENT CONFIGURATION

Do not hardcode:

MySQL password

JWT secret

Production credentials

Use environment variables.

Provide:

application.properties

with placeholders.

Create:

.env.example

Example:

DB_USERNAME=your_username

DB_PASSWORD=your_password

JWT_SECRET=your_secret

---

60. MYSQL CONFIGURATION

Database:

taskflow_db

Example configuration:

spring.datasource.url=jdbc:mysql://localhost:3306/taskflow_db

spring.datasource.username=${DB_USERNAME}

spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update

spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect

Do not expose credentials in Git.

---

61. DATABASE SCRIPT

Create:

database/schema.sql

Document how to create:

taskflow_db

and required tables.

---

62. README

Create a professional README.

Include:

Project title

Description

Features

Screenshots section

Technology stack

Architecture

Project structure

Database setup

Backend setup

Frontend setup

Environment variables

API documentation

Testing

Future improvements

Developer information

---

63. ARCHITECTURE DOCUMENTATION

In README explain:

React frontend

↓

Axios

↓

Spring Boot REST Controller

↓

Service Layer

↓

Repository Layer

↓

Hibernate/JPA

↓

MySQL

Also explain JWT authentication.

---

64. API DOCUMENTATION

Document:

POST /api/auth/register

POST /api/auth/login

GET /api/users/me

GET /api/tasks

GET /api/tasks/{id}

POST /api/tasks

PUT /api/tasks/{id}

DELETE /api/tasks/{id}

GET /api/tasks/statistics

For each:

- Method
- URL
- Authentication
- Request body
- Response
- Status codes

---

65. SECURITY

Implement:

- Spring Security
- JWT
- BCrypt
- Protected APIs
- User authorization
- Input validation
- CORS
- Exception handling
- No password exposure
- No hardcoded secrets

The backend must always identify the current user from the JWT.

Never trust user_id from frontend.

---

66. TESTING

After implementation, perform the following complete test.

TEST 1

Register:

Student A

TEST 2

Login as Student A.

TEST 3

Create five tasks.

Example:

Build Login API

Design Database

Create Dashboard

Complete Internship Documentation

Deploy Application

TEST 4

Edit one task.

TEST 5

Change:

Pending → In Progress

TEST 6

Change:

In Progress → Completed

TEST 7

Verify dashboard statistics.

TEST 8

Search task.

TEST 9

Filter by status.

TEST 10

Filter by priority.

TEST 11

Sort by deadline.

TEST 12

View task details.

TEST 13

Delete a task.

TEST 14

Logout.

TEST 15

Try accessing dashboard without login.

Expected:

Redirect to login.

TEST 16

Register Student B.

TEST 17

Login as Student B.

Verify:

Student B cannot see Student A's tasks.

TEST 18

Try accessing Student A's task ID.

Expected:

403 or 404.

---

67. DEVELOPMENT PROCESS

Build in this order.

PHASE 1:

Create Spring Boot backend.

PHASE 2:

Configure MySQL.

PHASE 3:

Create User entity.

PHASE 4:

Create authentication.

PHASE 5:

Implement JWT.

PHASE 6:

Create Task entity.

PHASE 7:

Implement CRUD APIs.

PHASE 8:

Implement authorization.

PHASE 9:

Test backend.

PHASE 10:

Create React + Vite frontend.

PHASE 11:

Create routing.

PHASE 12:

Create authentication context.

PHASE 13:

Create login/register pages.

PHASE 14:

Create dashboard.

PHASE 15:

Create task management pages.

PHASE 16:

Implement search/filter/sort.

PHASE 17:

Implement profile.

PHASE 18:

Improve UI.

PHASE 19:

Make responsive.

PHASE 20:

Run complete testing.

PHASE 21:

Fix all errors.

PHASE 22:

Create README.

---

68. IMPORTANT ANTIGRAVITY INSTRUCTION

Do not stop after generating the source code.

Actually run and inspect the project.

Verify:

Java compilation.

Maven dependencies.

Spring Boot startup.

MySQL connection.

Database creation.

REST APIs.

JWT authentication.

React compilation.

Frontend-backend communication.

CRUD operations.

Authorization.

Responsive UI.

If an error occurs:

Analyze the error.

Fix the code.

Run again.

Continue until the application works.

Do not leave broken or placeholder functionality.

Do not create fake data to simulate backend operations.

All task data must come from MySQL.

---

69. FINAL QUALITY CHECK

Before declaring completion:

[ ] React application runs

[ ] Spring Boot application runs

[ ] MySQL connection works

[ ] Registration works

[ ] Login works

[ ] Password is BCrypt hashed

[ ] JWT works

[ ] Protected routes work

[ ] Logou