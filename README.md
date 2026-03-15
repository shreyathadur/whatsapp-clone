# WhatsApp Full Stack Clone

A production-ready real-time chat application built with Spring Boot, React, and PostgreSQL.

## Features
- **Authentication**: JWT-based login/register with BCrypt password hashing.
- **Real-Time Chat**: One-to-one private messaging using WebSockets (STOMP over SockJS).
- **User Management**: Search users, view profiles, and update status/avatar.
- **Message Operations**: Delete messages, clear chat history (soft delete).
- **Responsive UI**: WhatsApp-like design using pure CSS, optimized for desktop and mobile.

## Tech Stack
- **Frontend**: Vite + React, Axios, React Router, SockJS, StompJS.
- **Backend**: Java 17, Spring Boot 3.2.4, Spring Security, Spring Data JPA, WebSocket.
- **Database**: PostgreSQL.
- **Containerization**: Docker.

---

## Setup and Installation

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL
- Maven

### 1. Backend Setup
1. Create a PostgreSQL database named `chatapp`.
2. Update `backend/src/main/resources/application.properties` with your DB credentials:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/chatapp
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```
3. Run the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

### 2. Frontend Setup
1. Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:8080/api
   VITE_WS_URL=http://localhost:8080/ws
   ```
2. Install dependencies and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Deployment Instructions

### Backend (Render)
1. Push the `backend` folder to a GitHub repository.
2. On Render, create a new **Web Service**.
3. Set the build command: `./mvnw clean package -DskipTests` (or use the Dockerfile).
4. Add environment variables:
   - `SPRING_DATASOURCE_URL`: Your PostgreSQL URL
   - `SPRING_DATASOURCE_USERNAME`: Your DB username
   - `SPRING_DATASOURCE_PASSWORD`: Your DB password
   - `PORT`: 8080

### Frontend (Vercel)
1. Push the `frontend` folder to a GitHub repository.
2. Connect the repository to Vercel.
3. Set the environment variables:
   - `VITE_API_URL`: Your deployed backend API URL (e.g., `https://my-backend.onrender.com/api`)
   - `VITE_WS_URL`: Your deployed backend WebSocket URL (e.g., `https://my-backend.onrender.com/ws`)
4. Vercel will automatically detect Vite and deploy.

---

## Docker Support
To run the backend using Docker:
```bash
cd backend
docker build -t chat-backend .
docker run -p 8080:8080 -e SPRING_DATASOURCE_URL=jdbc:postgresql://host.docker.internal:5432/chatapp chat-backend
```
