# 🧩 User Onboarding Microservice

A lightweight Node.js microservice to register businesses after POS plugin installation.  
It handles user registration, email verification, and generates a secure tenant ID and API key.

---

## 🚀 Features
- Register a new business
- Generate unique `tenantId` and `apiKey`
- Send email verification link with token
- Verify business email using token
- MongoDB with Mongoose models
- Centralized error handling
- Health check endpoint
- Graceful shutdown handling

## 🛠️ Tech Stack
- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- **bcrypt** for hashing API keys
- **dotenv** for environment configuration
- **nodemailer** (for sending emails – if enabled)
- **CORS** middleware


---

## 🧱 Folder Structure

microservices19/
├── config/ # MongoDB connection setup
│ └── db.js
├── controllers/ # Business logic for registration and verification
│ └── authController.js
├── models/ # Mongoose schemas
│ ├── Business.js
│ └── EmailToken.js
├── routes/ # API route definitions
│ └── authRoutes.js
├── utils/ # Utility functions (API key, Tenant ID generator)
│ ├── generateApiKey.js
│ └── generateTenantId.js
├── .env.example # Sample environment config (excluded: .env)
├── .gitignore # Prevents uploading of node_modules and .env
├── LICENSE # MIT License
├── README.md # You're reading it!
└── server.js # Main entry point


---


---


## ⚙️ Installation & Setup

1. **Clone repo**
```bash
   git clone https://github.com/your-username/user-onboarding-service.git
   cd user-onboarding-srvice

 2. **Install dependencies**
 npm install

 3. Setup environment variables in .env
 PORT=3000
MONGO_URI=mongodb://localhost:27017/user-onboarding
CLIENT_URL=http://localhost:3000

4️⃣ Start server
npm run dev   # with nodemon
npm start     # normal start


🧪 API Endpoints
🔹 Health Check
GET /api/v1/health
✅ Returns { status: "ok", uptime: <seconds> }

Response
{
  "status": "ok",
  "uptime": 123.45
}

🔹 Register Business
POST /api/v1/auth/register


Body
{
  "name": "TeraGrid Tech",
  "email": "business@example.com"
}

Response:

{
  "message": "Business registered successfully. Verification email sent."
}

🔹 Verify Email
GET /api/v1/auth/verify-email?email=business@example.com&token=12345


Response:

{
  "message": "Email verified successfully"
}

🛡️ Error Handling

All errors are handled via a centralized middleware:
{
  "message": "Invalid JSON payload"
}


👨‍💻 Author
Sumit Kumar
[@Intern TGT]2025