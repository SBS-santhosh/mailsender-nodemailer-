# MailSender Nodemailer Service

A robust Node.js/Express backend service designed to handle contact form submissions and send emails using **Nodemailer**. This service includes auto-reply functionality and secure environment variable configuration.

## Features

*   **REST API Endpoint**: `POST /send-email` to handle form data.
*   **Email Notifications**: instantly notifies the site owner of new contact attempts.
*   **Auto-Reply**: Sends a professional automatic response to the user who contacted you.
*   **Secure Config**: Uses `.env` to protect sensitive email credentials.
*   **CORS Enabled**: Configured to allow requests from your frontend applications.

## Tech Stack

*   **Runtime**: [Node.js](https://nodejs.org/)
*   **Framework**: [Express.js](https://expressjs.com/)
*   **Email Transport**: [Nodemailer](https://nodemailer.com/)
*   **Utilities**: `dotenv` (env vars), `cors` (Cross-Origin Resource Sharing), `body-parser`.

## Prerequisites

*   Node.js (v14 or higher recommended)
*   npm (Node Package Manager)
*   An email account (Gmail or generic SMTP service) for sending mails.

## Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder:
    ```bash
    cd mailsender-nodemailer-
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Configuration

1.  Create a `.env` file in the root directory.
2.  Add your email credentials and configuration:

    ```env
    PORT=3000
    EMAIL_SERVICE=gmail
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=your-app-specific-password
    ```

    > **Note**: For Gmail, it is recommended to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your login password.

## Usage

1.  **Start the server**:
    ```bash
    npm start
    # or for development with auto-restart if nodemon is installed:
    # nodemon server.js
    ```

2.  **Server Status**:
    The server will start on `http://localhost:3000` (or your defined port).
    You will see logs indicating success:
    ```
    Server running on http://localhost:3000
    Server is ready to send emails
    ```

## API Reference

### Send Email

*   **URL**: `/send-email`
*   **Method**: `POST`
*   **Headers**: `Content-Type: application/json`
*   **Body**:
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Project Inquiry",
      "message": "Hello, I would like to discuss a project..."
    }
    ```
*   **Success Response**:
    ```json
    {
      "success": true,
      "message": "Email sent successfully"
    }
    ```
