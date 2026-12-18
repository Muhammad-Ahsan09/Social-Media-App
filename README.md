# Solace – Cross-Platform Social Media Platform

Solace is a full-stack social media platform designed to bring people together through content sharing, meaningful connections, and real-time communication. It provides an interactive environment where users can share everyday moments, explore content, connect with friends, and document different chapters of their lives.

The platform features a React web application and a shared backend API that also supports a Flutter mobile application.

**Live Demo:** [Solace](https://social-media-app-d66c.vercel.app/)

## Features

- **User Authentication:** Secure authentication using JWT stored in HTTP-only cookies.
- **User Profiles:** Create and manage personal profiles.
- **Posts:** Share images and videos, interact with posts through likes and comments.
- **Friends:** Send, receive, and manage friend requests.
- **Moments:** Share temporary stories that automatically expire after 24 hours.
- **Scenes:** Short-form video content with a maximum duration of 120 seconds.
- **Journeys:** Organize life experiences into collections of chapters.
- **Real-Time Communication:** Real-time messaging and updates using Socket.IO.
- **Search & Discovery:** Discover users and explore shared content.
- **Media Management:** Image and video uploads with processing and cloud storage.

## Tech Stack

### Frontend

- React
- Tailwind CSS
- JavaScript

### Backend

- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- Multer
- Sharp

### Database & Storage

- MySQL / TiDB
- Cloudflare R2

### Deployment & DevOps

- Docker
- AWS EC2
- Nginx
- GitHub Actions (CI/CD)

## Architecture

Solace follows a client-server architecture.

- The React web application communicates with the backend through REST APIs.
- The Flutter mobile application consumes the same backend API.
- MySQL/TiDB handles persistent application data.
- Socket.IO provides real-time communication.
- Cloudflare R2 stores uploaded media.
- The backend runs inside a Docker container deployed on AWS EC2.
- Nginx acts as a reverse proxy, handling incoming HTTPS traffic and forwarding requests to the backend.

## Deployment

The backend is containerized using Docker and deployed on an AWS EC2 instance.

The deployment setup includes:

1. Docker image builds for the backend.
2. AWS EC2 hosting.
3. Nginx reverse proxy configuration.
4. HTTPS configuration using Certbot.
5. GitHub Actions workflow for automated deployment.

## Project Highlights

- Developed a shared backend supporting both web and mobile clients.
- Implemented authentication and protected API endpoints.
- Integrated real-time communication using Socket.IO.
- Implemented media upload and processing workflows.
- Containerized and deployed the backend using Docker and AWS EC2.
- Configured an automated deployment pipeline using GitHub Actions.

## Live Application

[Visit Solace](https://social-media-app-d66c.vercel.app/)

---

**Solace** – Connecting people through moments, stories, and shared experiences.
