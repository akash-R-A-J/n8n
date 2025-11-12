<h1 align="center">
  n8n Workflow Automation Platform
</h1>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg" alt="Node Version">
  <img src="https://img.shields.io/badge/TypeScript-5.9-blue.svg" alt="TypeScript">
</p>

A full-stack open-source workflow automation platform with AI integration capabilities, enabling users to create, store, and execute custom workflows with interconnected nodes for AI processing, Telegram messaging, and form-based data collection.<cite />

---

## 🚀 Features

- **Visual Workflow Builder**: Drag-and-drop interface for creating complex automation workflows<cite />
- **AI Integration**: Google Generative AI (Gemini) integration with function calling support [1](#1-0) 
- **Telegram Bot**: Send automated messages through Telegram [2](#1-1) 
- **Multi-Tenant Architecture**: User-scoped workflows and credentials with JWT authentication<cite />
- **DAG-Based Execution**: Intelligent workflow execution with automatic dependency resolution<cite />
- **Credential Management**: Secure storage of external service credentials<cite />

> Detailed Documentation: [n8n docs](https://deepwiki.com/akash-R-A-J/n8n)

---

## 🏗️ Architecture

The system consists of two main components:

### Backend (`05-backend-n8n`)
- **Framework**: Express.js with TypeScript [3](#1-2) 
- **Database**: PostgreSQL with connection pooling [4](#1-3) 
- **Authentication**: JWT tokens with bcrypt password hashing [5](#1-4) [6](#1-5) 
- **Event Streaming**: Kafka integration for asynchronous processing [7](#1-6) 

### Frontend (`n8n-frontend`)
- **Framework**: React + TypeScript + Vite [8](#1-7) 
- **Flow Editor**: React Flow for visual workflow creation<cite />
- **State Management**: Recoil for global state<cite />
- **Routing**: React Router for navigation<cite />

---

## 🔄 Project Flow Diagram

<img width="1395" height="876" alt="n8n_project_flow" src="https://github.com/user-attachments/assets/d8f0b3ae-c8fe-430e-931d-f9d8e531e011" />

## 🔄 Request Flow Diagram

<img width="1562" height="901" alt="n8n_request_flow" src="https://github.com/user-attachments/assets/8a05fd34-a7f6-4997-a011-8977db7cc91a" />


## 🔄 Execution Flow Diagram

<img width="1808" height="397" alt="n8n_execution_flow" src="https://github.com/user-attachments/assets/4f33ac38-27ec-4e0a-86d0-03ade69a7399" />

## 🔄 n8n Dashboard Preview

<img width="1917" height="930" alt="image" src="https://github.com/user-attachments/assets/1e0f33b4-cfe0-4243-91a1-b3412e64c7cf" />


---

## 📋 Prerequisites

- Node.js >= 18
- PostgreSQL database
- Google Generative AI API key (for AI features)
- Telegram Bot token (for Telegram integration)

---

## 🛠️ Installation

### Backend Setup

```bash
cd 05-backend-n8n
npm install
```

Create a `.env` file with the following variables:
```env
DB_USER=your_db_user
DB_HOST=localhost
DB_DATABASE=your_db_name
DB_PASSWORD=your_db_password
DB_PORT=5432
JWT_SECRET=your_jwt_secret
```

### Frontend Setup

```bash
cd n8n-frontend
npm install
```

---

## 🚀 Running the Application

### Start Backend
```bash
cd 05-backend-n8n
npm run dev
```
Server runs on `http://localhost:5000`<cite />

### Start Frontend
```bash
cd n8n-frontend
npm run dev
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/v1/signup` - User registration<cite />
- `POST /api/v1/signin` - User login with JWT token<cite />

### Workflows (Protected)
- `POST /api/v1/workflow` - Create/update workflow<cite />
- `GET /api/v1/workflow` - Get all user workflows<cite />
- `PUT /api/v1/workflow/:id` - Update specific workflow<cite />

### Credentials (Protected)
- `POST /api/v1/credential` - Add credential<cite />
- `GET /api/v1/credential` - Get user credentials<cite />
- `DELETE /api/v1/credential` - Delete credential<cite />

### Forms
- `GET /api/v1/form/:workflowId/:nodeId` - Get form definition<cite />
- `POST /api/v1/form/:workflowId/:nodeId` - Submit form and trigger workflow<cite />

---

## 🔧 Supported Node Types

- **Google Form**: Form-based data collection<cite />
- **AI Agent**: Google Generative AI integration with function calling<cite />
- **Telegram Message**: Send messages via Telegram Bot<cite />

---

## 🗄️ Database Schema

The system uses three PostgreSQL schemas:

- `user_schema.users` - User accounts with bcrypt-hashed passwords<cite />
- `workflow_schema.workflow` - Workflow definitions with JSONB nodes and connections<cite />
- `credential_schema.credential` - External service credentials<cite />

---

## 🔐 Security

- JWT-based authentication with 2-hour token expiration<cite />
- Bcrypt password hashing with salt rounds<cite />
- User-scoped data isolation at database level<cite />
- Credential encryption in JSONB storage<cite />

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.<cite />

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.<cite />

---

## 👨‍💻 Author

**Akash Raj**

- GitHub: [@akash-R-A-J](https://github.com/akash-R-A-J)

---

## 🙏 Acknowledgments

- Inspired by [n8n.io](https://n8n.io) - the workflow automation platform
- Built with modern web technologies and best practices<cite />

---
