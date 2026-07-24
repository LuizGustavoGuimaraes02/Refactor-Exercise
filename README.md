# People API

A RESTful API built with **Node.js**, **Express**, and **MongoDB** to perform CRUD operations on people records. This project also includes JWT authentication, centralized error handling, and a modular project structure.

## Features

- Create a person
- Get all people
- Get a person by ID
- Update a person
- Delete a person
- Filter people by `firstName` or `salary`
- JWT authentication
- Centralized error handling middleware
- Modular architecture (Controllers, Routers, Middleware)

---

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- dotenv

---

## Project Structure

```
people-api/
│
├── controllers/
│   ├── authController.js
│   └── personController.js
│
├── middleware/
│   ├── asyncHandler.js
│   ├── authMiddleware.js
│   └── errorHandler.js
│
├── models/
│   └── PersonModel.js
│
├── routers/
│   ├── authRouter.js
│   └── personRouter.js
│
├── app.js
├── package.json
├── .env
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

Run the project:

```bash
node app.js
```

The server will start at:

```
http://localhost:4000
```

---

## API Endpoints

### Authentication

Generate a JWT token:

```http
POST /api/v1/auth/token
```

Request Body:

```json
{
  "username": "admin",
  "password": "1234"
}
```

---

### People

All endpoints below require a JWT token in the Authorization header.

```
Authorization: Bearer <your_token>
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/people | Get all people |
| POST | /api/v1/people | Create a person |
| GET | /api/v1/people/:id | Get a person by ID |
| PATCH | /api/v1/people/:id | Update a person |
| DELETE | /api/v1/people/:id | Delete a person |

---

## Error Handling

The API uses centralized error handling through middleware.

Common responses include:

- **400** Bad Request
- **401** Unauthorized
- **404** Not Found
- **500** Internal Server Error

---

## Author

Luiz Gustavo Guimarães
