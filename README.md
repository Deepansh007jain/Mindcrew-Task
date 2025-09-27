# 🏥 Symptom Helper - AI-Powered Health Assistant

A comprehensive full-stack application that provides intelligent symptom analysis using rule-based reasoning and AI-powered suggestions via Google's Gemini API.

![Symptom Helper](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3+-cyan)

## 🌟 Features

### 🧠 **Intelligent Analysis**
- **Rule-Based Engine**: Server-side reasoning with 10+ symptom pattern combinations
- **AI Enhancement**: Google Gemini API integration for enhanced suggestions
- **Severity Assessment**: Automatic severity level detection (low, moderate, high, emergency)
- **Real-time Processing**: Instant analysis with both rule-based and AI responses

### 🎨 **Modern UI/UX**
- **Responsive Design**: Beautiful, mobile-first interface
- **Glassmorphism Effects**: Modern glassmorphism design with smooth animations
- **Dark/Light Mode**: Theme switching with system preference detection
- **Interactive Components**: Smooth transitions and hover effects
- **Particle Background**: Animated particle effects for enhanced visual appeal

### 📊 **Data Management**
- **History Tracking**: Complete analysis history with timestamps
- **Notes Support**: Additional context for better analysis
- **Dynamic Symptoms**: 40+ common symptoms loaded from backend
- **Data Persistence**: SQLite database with Prisma ORM
- **CRUD Operations**: Full create, read, update, delete functionality

### 🔒 **Security & Performance**
- **Rate Limiting**: API protection against abuse
- **CORS Configuration**: Secure cross-origin resource sharing
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Graceful error management and user feedback
- **Health Monitoring**: Real-time API health checks

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (React/Vite)  │◄──►│   (Node/Express)│◄──►│   (SQLite)      │
│                 │    │                 │    │                 │
│ • Symptom Input │    │ • Rule Engine   │    │ • Symptom Logs  │
│ • AI Suggestions│    │ • Gemini API    │    │ • Analysis Data │
│ • History Mgmt  │    │ • Data Storage  │    │ • User Sessions │
│ • Theme System  │    │ • Rate Limiting │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** 9+
- **Git**

### 1. Clone the Repository
```bash
git clone <repository-url>
cd symptom-sage-assist-26
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your configuration
nano .env
```

**Required Environment Variables:**
```env
# Database
DATABASE_URL="file:./dev.db"

# Gemini API (Optional - for AI suggestions)
GEMINI_API_KEY="your_gemini_api_key_here"
GEMINI_API_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"

# Server Configuration
PORT=3001
NODE_ENV=development

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Create database and tables
npm run db:push
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### 6. Access the Application
- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:3001
- **API Health**: http://localhost:3001/health
- **Database Studio**: `npm run db:studio`

## 📚 API Documentation

### Base URL
```
http://localhost:3001
```

### Endpoints

#### 🔍 **Symptom Analysis**
```http
POST /api/symptoms
Content-Type: application/json

{
  "symptoms": ["fever", "cough", "headache"],
  "notes": "Started yesterday evening"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx1234567890",
    "rule_based": "Possible flu or respiratory infection...",
    "ai_suggestion": "Based on your symptoms...",
    "severity_level": "high",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

#### 📋 **History Management**
```http
GET /api/symptoms/history?limit=10&offset=0
```

#### 🎯 **Common Symptoms**
```http
GET /api/symptoms/common
```

#### 🗑️ **Delete Analysis**
```http
DELETE /api/symptoms/:id
```

#### ❤️ **Health Check**
```http
GET /api/health
```

## 🛠️ Development

### Project Structure
```
symptom-sage-assist-26/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI components
│   │   ├── SymptomInput.tsx
│   │   ├── RuleBasedSuggestion.tsx
│   │   ├── AISuggestion.tsx
│   │   └── SymptomHistory.tsx
│   ├── pages/              # Page components
│   │   └── Index.tsx
│   ├── services/           # API services
│   │   └── api.ts
│   ├── utils/              # Utility functions
│   │   └── symptomLogic.ts
│   ├── controllers/        # Backend controllers
│   ├── middleware/         # Express middleware
│   ├── routes/             # API routes
│   └── server.js           # Main server file
├── prisma/
│   └── schema.prisma       # Database schema
├── public/                 # Static assets
└── package.json
```

### Available Scripts

#### Backend Scripts
```bash
npm run dev              # Start development server
npm start                # Start production server
npm run test             # Test API endpoints
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema to database
npm run db:studio        # Open database browser
```

#### Frontend Scripts
```bash
npm run dev:frontend     # Start Vite development server
npm run build:frontend   # Build for production
npm run preview:frontend # Preview production build
```

### Database Schema

```sql
model SymptomLog {
  id                    String   @id @default(cuid())
  symptoms              String   // JSON string of symptoms array
  notes                 String?
  ruleBasedSuggestion   String
  aiSuggestion          String
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt

  @@map("symptom_logs")
}
```

## 🧪 Testing

### Test the Backend API
```bash
npm test
```

### Test Individual Components
```bash
# Test symptom analysis
curl -X POST http://localhost:3001/api/symptoms \
  -H "Content-Type: application/json" \
  -d '{"symptoms": ["fever", "cough"], "notes": "Started yesterday"}'

# Test health check
curl http://localhost:3001/health

# Test common symptoms
curl http://localhost:3001/api/symptoms/common
```

## 🚀 Deployment

### Backend Deployment

1. **Environment Variables**
   ```env
   NODE_ENV=production
   PORT=3001
   DATABASE_URL="your_production_database_url"
   GEMINI_API_KEY="your_production_api_key"
   ```

2. **Build and Start**
   ```bash
   npm install --production
   npm start
   ```

### Frontend Deployment

1. **Build for Production**
   ```bash
   npm run build:frontend
   ```

2. **Deploy to Static Hosting**
   - Upload `dist/` folder to your hosting service
   - Configure environment variables for API URL

### Docker Deployment

```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
EXPOSE 3001
CMD ["npm", "start"]
```

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v3+ with custom design system:
- Custom color palette with HSL values
- Glassmorphism utilities
- Gradient backgrounds
- Custom animations and keyframes

### Vite Configuration
- React with SWC for fast compilation
- TypeScript support
- Path aliases (@/ for src/)
- Port 8080 for development

### Prisma ORM
- SQLite database for development
- PostgreSQL/MySQL for production
- Automatic migrations
- Type-safe database access

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Common Issues

**Frontend won't start:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev:frontend
```

**Backend database errors:**
```bash
# Reset database
rm dev.db
npm run db:push
```

**API connection issues:**
- Check if backend is running on port 3001
- Verify `.env.local` has correct API URL
- Check browser console for CORS errors

### Getting Help

- 📧 **Email**: support@symptomhelper.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- 📖 **Documentation**: [Wiki](https://github.com/your-repo/wiki)

## 🙏 Acknowledgments

- **Google Gemini API** for AI-powered suggestions
- **Prisma** for database management
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible components

---

<div align="center">

**Built with ❤️ for better health awareness**

[⭐ Star this repo](https://github.com/your-repo) • [🐛 Report Bug](https://github.com/your-repo/issues) • [💡 Request Feature](https://github.com/your-repo/issues)

</div>