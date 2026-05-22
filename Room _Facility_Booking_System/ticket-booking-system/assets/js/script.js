document.addEventListener('DOMContentLoaded', function () {
    function fieldValue(form, name) {
        var field = form.querySelector('[name="' + name + '"]');
        return field ? field.value : '';
    }

    function todayString() {
        var today = new Date();
        var month = String(today.getMonth() + 1).padStart(2, '0');
        var day = String(today.getDate()).padStart(2, '0');
        return today.getFullYear() + '-' + month + '-' + day;
    }

    function findErrorBox(form) {
        var errorBox = form.querySelector('.js-form-errors');

        if (!errorBox) {
            errorBox = document.createElement('div');
            errorBox.className = 'message error js-form-errors';
            errorBox.setAttribute('role', 'alert');
            form.insertBefore(errorBox, form.firstChild);
        }

        return errorBox;
    }

    function showFormErrors(form, errors) {
        var errorBox = findErrorBox(form);

        errorBox.innerHTML = '';
        errors.forEach(function (error) {
            var paragraph = document.createElement('p');
            paragraph.textContent = error;
            errorBox.appendChild(paragraph);
        });

        errorBox.hidden = false;
    }

    function clearFormErrors(form) {
        var errorBox = form.querySelector('.js-form-errors');

        if (errorBox) {
            errorBox.innerHTML = '';
            errorBox.hidden = true;
        }
    }

    function stopWithErrors(event, form, errors) {
        if (errors.length > 0) {
            event.preventDefault();
            showFormErrors(form, errors);
        } else {
            clearFormErrors(form);
        }
    }

    var menuButton = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.main-nav');

    if (menuButton && nav) {
        menuButton.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    var deleteButtons = document.querySelectorAll('.js-confirm-delete');
    deleteButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            if (!confirm('Are you sure you want to delete this room?')) {
                event.preventDefault();
            }
        });
    });

    var registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function (event) {
            var errors = [];
            var fullName = fieldValue(registerForm, 'full_name').trim();
            var email = fieldValue(registerForm, 'email').trim();
            var password = fieldValue(registerForm, 'password');
            var confirmPassword = fieldValue(registerForm, 'confirm_password');

            if (fullName === '') {
                errors.push('Full name is required.');
            }

            if (email === '') {
                errors.push('Email address is required.');
            }

            if (password === '') {
                errors.push('Password is required.');
            } else if (password.length < 6) {
                errors.push('Password must be at least 6 characters.');
            }

            if (confirmPassword === '') {
                errors.push('Please confirm your password.');
            }

            if (password !== '' && confirmPassword !== '' && password !== confirmPassword) {
                errors.push('Passwords do not match.');
            }

            stopWithErrors(event, registerForm, errors);
        });
    }

    var bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (event) {
            var errors = [];
            var bookingDate = fieldValue(bookingForm, 'booking_date');
            var startTime = fieldValue(bookingForm, 'start_time');
            var endTime = fieldValue(bookingForm, 'end_time');
            var purpose = fieldValue(bookingForm, 'purpose').trim();

            if (bookingDate === '') {
                errors.push('Booking date is required.');
            } else if (bookingDate < todayString()) {
                errors.push('Booking date cannot be in the past.');
            }

            if (startTime === '') {
                errors.push('Start time is required.');
            }

            if (endTime === '') {
                errors.push('End time is required.');
            }

            if (startTime && endTime && startTime >= endTime) {
                errors.push('End time must be later than start time.');
            }

            if (purpose.length < 5) {
                errors.push('Purpose must be at least 5 characters.');
            } else if (purpose.length > 255) {
                errors.push('Purpose must be 255 characters or fewer.');
            }

            stopWithErrors(event, bookingForm, errors);
        });
    }

    var roomForm = document.querySelector('.room-form');
    if (roomForm) {
        roomForm.addEventListener('submit', function (event) {
            var errors = [];
            var name = fieldValue(roomForm, 'name').trim();
            var location = fieldValue(roomForm, 'location').trim();
            var capacity = parseInt(fieldValue(roomForm, 'capacity'), 10);
            var description = fieldValue(roomForm, 'description').trim();

            if (name === '') {
                errors.push('Room name is required.');
            }

            if (location === '') {
                errors.push('Location is required.');
            }

            if (isNaN(capacity) || capacity < 1) {
                errors.push('Capacity must be at least 1.');
            }

            if (description === '') {
                errors.push('Description is required.');
            }

            stopWithErrors(event, roomForm, errors);
        });
    }
});
