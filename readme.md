# Express TypeScript User API + Email Service

REST API sederhana menggunakan **Express.js + TypeScript** untuk:

- CRUD User
- Authentication (Login & Register)
- Send Email menggunakan **Nodemailer**
- Validasi email unik
- Environment configuration (`.env`)

---

## 🚀 Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- Nodemailer
- dotenv

---

---

## ⚙️ Environment Variables

Buat file `.env` di root project:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/express_ts
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com

MAIL_PASS=your_app_password
MAIL_FROM="Express API your_email@gmail.com
"
```

## 📦 Install Dependencies

npm install

### Install Dev Dependencies

npm install -D typescript ts-node-dev @types/node @types/express

---

## ▶️ Run Project

### Development

npm run dev

### Production

npm run build
npm start

---

## 📌 API Endpoints

### 🔐 Auth

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /auth/register | Register user |
| POST   | /auth/login    | Login user    |

---

### 👤 User CRUD

| Method | Endpoint   | Description    |
| ------ | ---------- | -------------- |
| POST   | /users     | Create user    |
| GET    | /users     | Get all users  |
| GET    | /users/:id | Get user by ID |
| PUT    | /users/:id | Update user    |
| DELETE | /users/:id | Delete user    |

---

### ✉️ Send Email

| Method | Endpoint    | Description |
| ------ | ----------- | ----------- |
| POST   | /send-email | Send email  |

#### Body Example

```json
{
  "to": "user@example.com",
  "subject": "Welcome",
  "text": "Hello from Express API",
  "html": "<b>Hello from Express API</b>"
}
```

# 🧪 Postman Notes

- Header wajib:

```
Content-Type: application/json

.env tidak terbaca
Pastikan dotenv.config() dipanggil paling atas di app.ts

import dotenv from "dotenv";
dotenv.config();
Restart server setelah update .env
```
