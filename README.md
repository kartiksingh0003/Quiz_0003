# Prompt Quizzer - Quiz Game

This is my **Web Dev I Lab Assignment 4** project. It is a simple JavaScript quiz game that runs completely inside the browser console without using any HTML or CSS.

## Features

- Stores 5 questions and answers in an array of objects (`quizQuestions`).
- Uses a `for` loop to ask each question one by one using `prompt()`.
- Cleans up user input using `toLowerCase()` and `trim()` so capital letters or extra spaces don't cause wrong results.
- Gives instant feedback after every question using `alert()`.
- Tracks the user's score and shows the final score at the end.

## How to Run

1. Open any web browser (like Chrome or Edge).
2. Right-click anywhere on the page and click **Inspect** (or press `F12` / `Ctrl + Shift + I`).
3. Go to the **Console** tab.
4. Copy the code from `quiz.js`, paste it into the console, and press **Enter**.
5. Answer the questions in the prompt boxes as they pop up.

> **Note:** If Chrome blocks pasting in the console for the first time, type `allow pasting` and press Enter, then paste the code.

## Files Included

- `quiz.js` - Main JavaScript file containing the questions and quiz logic.
- `README.md` - Basic details and instructions for running the quiz.
