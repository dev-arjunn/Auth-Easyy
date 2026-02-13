# AuthEasy

AuthEasy is a lightweight and secure authentication helper for Node.js applications.

It simplifies the user signup process by providing built-in input validation, sanitization, and secure password hashing using bcrypt.

## Features

- Username, email, and password validation
- Input sanitization to prevent XSS attacks
- Secure password hashing with bcrypt
- Clean and reusable class-based structure
- Easy integration with any database

## Installation

npm install bcrypt

## Usage

const autheasy = require('./autheasy');

autheasy.processSignup(userData, async (user) => {
  // Save user to database
  return true;
});

## Requirements

- Node.js
- bcrypt

## Author

Arjunn-dev
