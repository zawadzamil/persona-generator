# 🚀 Quick Setup Guide

## To enable AI persona generation:

1. **Get your Gemini API key**:
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key

2. **Add the API key to your project**:
   - Open the `.env` file in the project root
   - Replace `your_gemini_api_key_here` with your actual API key:
   ```
   REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Restart the development server**:
   ```bash
   npm start
   ```

## ✨ Features Overview

### 🎯 Pre-defined Personas
- Choose from 50+ professional personas
- Organized by domain (Frontend, Backend, DevOps, etc.)
- Each role has a carefully crafted prompt
- One-click copy to clipboard

### 🤖 AI Persona Generator  
- Enter any job title or role
- Powered by Google's Gemini AI
- Generates unique, professional prompts
- Includes retry logic and error handling

### 🎨 Beautiful UI
- Modern gradient backgrounds
- Smooth animations and transitions
- Dark/Light mode with system detection
- Mobile-first responsive design
- Glassmorphism effects

### 🛠️ Technical Stack
- **React 18** + TypeScript
- **Tailwind CSS** for styling
- **React Context** for state management
- **Google Gemini AI** integration
- **Local Storage** for preferences

The app is now running at **http://localhost:3002** 🎉
