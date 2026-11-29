# React Quiz App

A simple multiple-choice quiz built with React and Vite.

## Features
- Start, quiz and result screens
- Instant right/wrong feedback on every question
- Progress bar and live score
- Questions kept in one file, so they are easy to edit
- Responsive layout

## Tech stack
React 18, Vite 5, plain CSS

## Getting started
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Project structure
```
src/
  App.jsx              # switches between screens, holds final score
  main.jsx             # entry point
  index.css            # styles
  data/questions.js    # quiz questions
  components/
    Start.jsx
    Quiz.jsx
    Result.jsx
```

## Add your own questions
Edit `src/data/questions.js`. Each question needs `question`, `options` (array) and `answer` (index of the correct option, starting at 0).

## Upload to GitHub
```bash
git init
git add .
git commit -m "Initial commit: React quiz app"
git branch -M main
git remote add origin https://github.com/<your-username>/react-quiz-app.git
git push -u origin main
```
