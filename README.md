# 🏛️ Digital CA - Contract Simplifier + Watchdog

An AI-powered legal assistant that simplifies contracts, identifies risks, and tracks renewals. Built with privacy in mind using local LLMs (Ollama).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React-61DAFB.svg)
![Flask](https://img.shields.io/badge/backend-Flask-000000.svg)
![Ollama](https://img.shields.io/badge/AI-Ollama-white.svg)

## ✨ Features

- **📄 Multi-Format Support**: Upload PDF, DOCX, TXT, or Image files (OCR included).
- **🤖 AI Analysis**: Uses local Llama 3.1 model to analyze contracts for risks, obligations, and hidden fees.
- **🛡️ Privacy First**: All analysis happens locally on your machine. No data is sent to the cloud.
- **📊 Risk Scoring**: Get a risk score (0-100) and actionable recommendations.
- **📅 Renewal Watchdog**: Automatically tracks renewal dates and warns you of upcoming deadlines.
- **💾 Contract Management**: Save, search, and manage your contracts in a local dashboard.

## 🚀 Quick Start

### Prerequisites

1. **Ollama**: Download and install from [ollama.ai](https://ollama.ai).
2. **Node.js**: Required for the frontend.
3. **Python 3.8+**: Required for the backend.
4. **Tesseract OCR**: Required for image support (see [OCR_SETUP.md](OCR_SETUP.md)).

### 1. Setup AI Model

Open a terminal and pull the Llama 3.1 model:

```bash
ollama pull llama3.1
ollama serve
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
# source venv/bin/activate

pip install -r requirements.txt
python database.py  # Initialize database
python app.py       # Start server
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to start using the app!

## 🏗️ Architecture

- **Frontend**: React, Vite, React Router, CSS Modules
- **Backend**: Flask, SQLAlchemy, SQLite
- **AI Engine**: Ollama (Local Llama 3.1)
- **OCR**: Tesseract, pdfplumber, python-docx

## 📚 Documentation

- [SETUP.md](SETUP.md) - Detailed setup instructions
- [OCR_SETUP.md](OCR_SETUP.md) - How to set up OCR for images

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.
