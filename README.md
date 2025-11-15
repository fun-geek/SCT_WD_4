# SCT_WD_4
# EnerQuiz — Energetic Study Motivation Quiz Game

EnerQuiz is a vibrant, animated quiz app designed to make studying feel energetic and fun. It features motivational feedback, power‑ups, an energy meter, and smooth UI animations across subjects like Math, Science, History, and Geography.

## Features
- Animated, energetic UI with floating shapes, confetti, and particle effects
- Subject selection: Math, Science, History, Geography
- Multiple‑choice questions with instant correct/incorrect feedback
- Study energy meter that fills as you answer correctly
- Progress bar, score, streak counter, and time tracking
- Power‑ups: Time Freeze, Double Points, Hint
- Motivational popups and floating messages during play
- Results screen with achievements and share button
- Saves progress to `localStorage` for simple tracking
- Responsive design and keyboard shortcuts (1–4 to answer, Enter to start)

## Tech Stack
- `HTML`, `CSS`, `JavaScript` (no framework, no build step)

## Project Structure
```
quiz game 2/
├─ index.html      # App markup and screens
├─ styles.css      # Energetic styling & animations
└─ script.js       # Game logic, questions, power-ups, progress
```

## Run Locally
You can open the app directly or serve it locally.

- Option A: Double‑click `index.html` to open in your browser.
- Option B: Use a lightweight dev server (PowerShell / Python):
  1. Open PowerShell in the project folder
  2. Run: `python -m http.server 8000`
  3. Open: `http://localhost:8000`

> Tip: If Python is not installed, you can install it from python.org or use any static server you prefer.

## Gameplay Overview
- Choose a subject, click “Start Learning!”, and answer multiple‑choice questions.
- Correct answers increase your score and energy meter; enjoy motivational animations.
- Use power‑ups to freeze time (visual), double points for 1 question, or highlight a hint.
- At the end, view your score, streak, time spent, achievement badge, and share your results.

## Customize Questions & Subjects
Questions live in `script.js` inside `quizDatabase`.

### Add a question
```js
quizDatabase.math.push({
  question: "What is 2 + 2?",
  answers: ["3", "4", "5", "2"],
  correct: 1,              // index into answers
  motivation: "Great calculation! 🎯"
});
```

### Add a new subject
```js
quizDatabase.physics = [
  {
    question: "Acceleration due to gravity (approx)?",
    answers: ["9.8 m/s²", "8.9 m/s²", "10 m/s²", "9.2 m/s²"],
    correct: 0,
    motivation: "Physics pro! ⚛️"
  }
];
```

### Power‑up counts
At the top of `script.js`, adjust the initial counts:
```js
powerups = { timeFreeze: 3, doublePoints: 2, hint: 3 };
```

### Progress storage
Progress is saved to `localStorage` under key `enerquiz_progress` with entries like:
```json
{
  "totalScore": 70,
  "correctAnswers": 7,
  "totalQuestions": 10,
  "streak": 4,
  "subject": "math",
  "date": "2025-11-15T12:34:56.000Z"
}
```

## Extending Question Types
Currently, questions are single‑select multiple choice. Here’s how you can extend:

### Multi‑select (checkboxes)
Data model suggestion:
```js
{
  type: "multi",
  question: "Select prime numbers",
  answers: ["4", "5", "7", "9"],
  correctAnswers: [1, 2], // indices
  motivation: "Prime performance! 🔢"
}
```
Implementation pointers:
- In `loadQuestion()`, if `type === 'multi'`, render checkboxes and a “Submit” button.
- In `selectAnswer()`, compare the selected set to `correctAnswers` (set equality).
- Score: award full points only if all correct options are selected.

### Fill in the blanks (text input)
Data model suggestion:
```js
{
  type: "text",
  question: "The capital of France is ____.",
  correctText: ["Paris"],
  motivation: "Magnifique! 🇫🇷"
}
```
Implementation pointers:
- In `loadQuestion()`, render a text input and “Submit” button.
- In `selectAnswer()`, compare case‑insensitively; allow synonyms via `correctText` array.

> Where to hook: add branches in `loadQuestion()` and `selectAnswer()` based on `question.type`, otherwise default to current single‑select behavior.

## Keyboard Shortcuts
- `1`–`4`: select an answer
- `Enter`: start quiz when enabled
- `Escape`: go back to Home (if in quiz)

## Troubleshooting
- If the start button does nothing, select a subject first.
- If your browser blocks `navigator.share`, the app copies share text to clipboard instead.
- If nothing appears at `http://localhost:8000`, verify Python is installed and the terminal shows “Serving HTTP…”.

## Contributing
- Keep styles energetic but accessible (contrast and clear states).
- Prefer small, focused changes. Open an issue or comment before large refactors.

Enjoy learning with energy! 🚀📚⚡
