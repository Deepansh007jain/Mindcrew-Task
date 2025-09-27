# Frontend-Backend Integration Guide

This guide explains how to integrate the Symptom Helper frontend with the backend API.

## 🚀 Quick Start

### 1. Backend Setup (Already Complete)
The backend is already set up and running. Make sure it's running on port 3001:

```bash
# In the backend directory
npm run dev
```

### 2. Frontend Environment Setup

Create a `.env.local` file in your frontend project root:

```bash
# Copy the example file
cp env.local.example .env.local
```

The `.env.local` file should contain:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_DEBUG=false
```

### 3. Install Frontend Dependencies

Make sure you have all required dependencies installed:

```bash
npm install
```

Required dependencies:
- `react`
- `framer-motion`
- `lucide-react`
- `axios` (for API calls)

### 4. Start the Frontend

```bash
npm run dev
```

## 🔧 Integration Details

### API Service (`src/services/api.ts`)
- Handles all communication with the backend
- Provides typed interfaces for API responses
- Includes error handling and request configuration

### Updated Symptom Logic (`src/utils/symptomLogic.ts`)
- Replaced local rule-based logic with backend API calls
- Uses `analyzeSymptoms()` function for complete analysis
- Includes history management and common symptoms fetching

### Updated Components

#### `SymptomInput.tsx`
- Now fetches common symptoms from backend API
- Includes notes field for additional context
- Updated to pass notes to backend

#### `RuleBasedSuggestion.tsx`
- Updated to accept severity level from backend
- Falls back to local calculation if backend data unavailable

#### `SymptomHistory.tsx` (New)
- Displays user's symptom analysis history
- Allows viewing and deleting previous analyses
- Refreshes automatically after new analyses

#### `Index.tsx` (Main Page)
- Updated to use backend API for all operations
- Added API health checking
- Integrated history functionality
- Added connection status indicator

## 📡 API Endpoints Used

The frontend now uses these backend endpoints:

- `POST /api/symptoms` - Analyze symptoms
- `GET /api/symptoms/history` - Get analysis history
- `GET /api/symptoms/common` - Get common symptoms list
- `GET /api/health` - Check backend health
- `DELETE /api/symptoms/:id` - Delete specific analysis

## 🔄 Data Flow

1. **User Input**: User selects symptoms and adds notes
2. **API Call**: Frontend sends data to backend `/api/symptoms`
3. **Backend Processing**: 
   - Rule-based analysis
   - AI enhancement (if Gemini API configured)
   - Database storage
4. **Response**: Backend returns analysis results
5. **Display**: Frontend shows both rule-based and AI suggestions
6. **History**: Analysis is automatically saved and can be viewed later

## 🛠 Features Added

### Backend Integration
- ✅ Real-time symptom analysis via API
- ✅ Server-side rule-based reasoning
- ✅ AI-powered suggestions via Gemini API
- ✅ Database persistence
- ✅ History management

### Frontend Enhancements
- ✅ Dynamic common symptoms loading
- ✅ Notes field for additional context
- ✅ History viewing and management
- ✅ API health monitoring
- ✅ Connection status indicator
- ✅ Error handling and fallbacks

### User Experience
- ✅ Seamless backend integration
- ✅ Real-time analysis results
- ✅ Persistent data storage
- ✅ History tracking
- ✅ Offline fallback support

## 🔧 Configuration

### Backend Configuration
The backend uses these environment variables:
```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="your_gemini_api_key_here"
PORT=3001
```

### Frontend Configuration
The frontend uses these environment variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_DEBUG=false
```

## 🚨 Error Handling

The integration includes comprehensive error handling:

- **API Unavailable**: Shows connection status and fallback messages
- **Network Errors**: Graceful degradation with user-friendly messages
- **Validation Errors**: Clear error messages for invalid input
- **Backend Errors**: Proper error propagation and display

## 🧪 Testing

Test the integration:

1. **Start Backend**: `npm run dev` (in backend directory)
2. **Start Frontend**: `npm run dev` (in frontend directory)
3. **Test Analysis**: Submit symptoms and verify results
4. **Test History**: Check that analyses are saved and displayed
5. **Test Common Symptoms**: Verify dynamic loading works

## 🔍 Troubleshooting

### Common Issues

1. **Backend Not Running**
   - Check if backend is running on port 3001
   - Verify API health at `http://localhost:3001/health`

2. **CORS Issues**
   - Backend includes CORS configuration
   - Check browser console for CORS errors

3. **API Key Issues**
   - Gemini API key is optional
   - AI suggestions will show fallback if not configured

4. **Database Issues**
   - Backend uses SQLite, no external database needed
   - Check backend logs for database errors

### Debug Mode

Enable debug mode by setting:
```env
NEXT_PUBLIC_DEBUG=true
```

This will show additional console logs for debugging.

## 📚 Next Steps

1. **Deploy Backend**: Deploy to a cloud service (Vercel, Railway, etc.)
2. **Update Frontend**: Point to production backend URL
3. **Add Authentication**: Implement user accounts if needed
4. **Enhance UI**: Add more visual indicators and animations
5. **Add Features**: Implement additional health tracking features

## 🎉 Success!

Your frontend and backend are now fully integrated! The Symptom Helper app now provides:

- Real-time symptom analysis
- AI-powered health guidance
- Persistent data storage
- History tracking
- Professional-grade error handling

The integration maintains the beautiful UI while adding powerful backend functionality.
