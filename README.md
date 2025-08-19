# AI Persona Studio - React

A beautiful, modern React application for generating AI persona prompts. Choose from pre-defined personas or generate custom ones using Google's Gemini AI.

## Features

✨ **Pre-defined Personas**: Choose from a curated collection of professional personas across various domains  
🤖 **AI-Generated Personas**: Create custom persona prompts using Google's Gemini AI  
🌙 **Dark/Light Mode**: Seamless theme switching with persistent preferences  
📱 **Responsive Design**: Beautiful UI that works on all devices  
⚡ **Modern Stack**: Built with React, TypeScript, and Tailwind CSS

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Gemini API Key
1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add your API key to the `.env` file:
   ```
   REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
   ```

### 3. Start Development Server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for modern styling  
- **Google Gemini AI** for persona generation
- **React Context** for state management
- **Local Storage** for theme persistence

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
