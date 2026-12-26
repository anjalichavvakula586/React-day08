# React Day 08 – Component Lifecycle (Show Time / Hide Time)

## 📌 Project Overview

This project demonstrates React Class Component Lifecycle methods through a simple Clock application.

The application displays the current time when the user clicks the **Show Time** button and hides the clock when the user clicks the **Hide Time** button.

It demonstrates how lifecycle methods work when a component is mounted, updated, and unmounted.

## ✨ Features

- **Show Time:** Displays the current time on the screen.
- **Hide Time:** Removes the clock component from the screen.
- **Live Clock:** Automatically updates the displayed time every second.
- **Lifecycle Tracking:** Demonstrates mounting, updating, and unmounting phases.
- **Interval Cleanup:** Clears the timer when the clock component is removed.

## 🛠️ Technologies Used

- React.js
- JavaScript
- JSX
- HTML
- CSS

## 🔄 React Lifecycle Methods Covered

### 1. Mounting Phase
The component is created and inserted into the DOM.

- `constructor()` – Initializes the component state.
- `render()` – Displays the clock UI.
- `componentDidMount()` – Starts the interval to update the time every second.

### 2. Updating Phase
The component updates whenever its state or props change.

- `render()` – Re-renders the UI with the updated time.
- `componentDidUpdate()` – Executes after the component updates.

### 3. Unmounting Phase
The component is removed from the DOM.

- `componentWillUnmount()` – Clears the interval using `clearInterval()` to prevent unnecessary background execution.

## ⚙️ How It Works

1. Initially, the clock is hidden.
2. Clicking **Show Time** renders the Clock component.
3. `componentDidMount()` starts the timer.
4. The time updates every second using `setState()`.
5. Clicking **Hide Time** removes the Clock component.
6. `componentWillUnmount()` clears the running interval.

## 📂 Project Structure

```text
react-day-08-component-lifecycle/
│
├── src/
│   ├── App.js
│   ├── Clock.js
│   ├── App.css
│   └── index.js
│
├── package.json
└── README.md
```

## 🚀 Key Learnings

- Understanding the three phases of React Class Component Lifecycle.
- Using `componentDidMount()` to perform actions after mounting.
- Understanding how `setState()` triggers component updates.
- Using `componentDidUpdate()` to track updates.
- Using `componentWillUnmount()` for cleanup.
- Understanding conditional rendering in React.
- Managing intervals with `setInterval()` and `clearInterval()`.

## ▶️ Run Locally

```bash
npm install
npm start
```

---

**Learning Progress:** Day 08 / 20

**Project:** Show Time / Hide Time – React Clock Application