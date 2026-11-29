# Employee Management App

A web-based Employee Management Application built with Angular and Bootstrap 5.

## Features

- **Authentication** – Login and logout functionality.
- **Employee Management** – Create, view, update, and delete employee data.
- **Search and Filtering** – Search employees by name, username, email, group, and status.
- **Sorting and Pagination** – Sort and navigate employee data across multiple pages.
- **Form Validation** – Validate required fields, email format, salary, and birth date using Template-driven Forms and Reactive Forms.
- **Angular Features** – Exploring different approaches using Template-driven Forms (`ngModel`), Reactive Forms (`FormGroup`), structural directives (`*ngIf`, `*ngFor`), and built-in control flow (`@if`, `@for`).
- **Responsive Design** – Responsive layout for desktop and mobile devices using Bootstrap.
- **Local Storage** – Persist employee data in the browser, even after closing or refreshing the page, unless browser data or Local Storage is cleared.


## Technology Stack

- Angular 19
- TypeScript
- Bootstrap 5
- HTML5
- CSS
- Browser Local Storage

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/iraafy/employee-management-app.git
```

### 2. Navigate to the Project Directory

```bash
cd Employee-Management-App
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
ng serve
```

### 5. Open the Application

```text
http://localhost:4200
```

## Login

- Username: `admin`
- Password: `admin123`

## Environment

The application uses browser Local Storage to store employee data. No backend configuration is required.

Data will remain saved even after the browser is closed or the page is refreshed, unless the user:
- Clears browser data or Local Storage.
- Uses a different browser or device.
- Manually deletes the stored data.
