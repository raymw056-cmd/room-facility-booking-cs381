# Room / Facility Booking System

A beginner-friendly college web project built with vanilla HTML, external CSS, external JavaScript, plain PHP with PDO, and MySQL.

## Features

- User registration and login/logout with sessions
- User and admin roles
- View rooms and room details
- Submit booking requests
- View personal bookings
- Admin dashboard
- Add, edit, and delete rooms
- Approve or reject booking requests
- Prevent double booking for the same room, date, and overlapping time
- Booking statuses: pending, approved, rejected
- Input validation, prepared statements, and basic CSRF protection
- Simple responsive layout without frameworks

## Sample Accounts

Use these after importing `database.sql`.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@example.com | password |
| User | user@example.com | password |

## Project Structure

```text
ticket-booking-system/
|-- admin/
|   |-- dashboard.php
|   `-- manage_rooms.php
|-- assets/
|   |-- css/
|   |   `-- style.css
|   |-- img/
|   |   `-- logo.svg
|   `-- js/
|       `-- script.js
|-- config/
|   `-- db.php
|-- includes/
|   |-- admin_check.php
|   |-- auth_check.php
|   |-- csrf.php
|   |-- footer.php
|   `-- header.php
|-- book.php
|-- database.sql
|-- index.php
|-- login.php
|-- logout.php
|-- my_bookings.php
|-- README.md
|-- register.php
|-- room.php
`-- rooms.php
```

## Setup with Laragon

1. Open Laragon and start Apache and MySQL.
2. Place this project folder inside:

```text
C:\laragon\www\ticket-booking-system
```

3. Open phpMyAdmin:

```text
http://localhost/phpmyadmin
```

4. Click **Import**, choose `database.sql`, and run the import.
5. Open the project in your browser:

```text
http://localhost/ticket-booking-system
```

## Database Configuration

The database connection is in `config/db.php`.

Default Laragon settings are already used:

```php
$host = 'localhost';
$dbname = 'room_booking_system';
$dbUser = 'root';
$dbPass = '';
```

If your MySQL username or password is different, update those values.

## Double Booking Rule

The system checks for overlapping pending or approved bookings before inserting a new request.

Two bookings overlap when:

```text
existing_start_time < new_end_time
AND
existing_end_time > new_start_time
```

Rejected bookings are ignored, so a rejected time slot can be requested again.

## Notes for Students

- This project intentionally avoids frameworks and packages.
- All database queries use PDO prepared statements.
- CSRF tokens are generated in `includes/csrf.php` and added to POST forms.
- Admin accounts are created from `database.sql`.
- New registered users automatically receive the `user` role.
- Rooms with booking records cannot be deleted, so booking history stays safe.
