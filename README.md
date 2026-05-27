# ⭕ Tic-Tac-Toe — Minimax AI

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/MUI-7-007FFF?style=for-the-badge&logo=mui&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
</p>

<p align="center">
  A beautifully crafted, feature-rich Tic-Tac-Toe game built with <strong>React 19 + Vite</strong>.
  Challenge an unbeatable <strong>Minimax AI</strong>, travel back through moves, and enjoy a premium
  dark-glass UI.
</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **Minimax AI** | Unbeatable AI opponent using full minimax algorithm |
| 🕒 **Time Travel** | Undo / Redo any move; click any entry in the move log |
| 🏆 **Scoreboard** | Persistent session scores for X, O, and Draws |
| 🎉 **Confetti** | Animated confetti burst on every win |
| 💡 **AI Thinking** | Animated dots show when AI is computing its move |
| 🎨 **Premium UI** | Glassmorphism dark theme, gradient accents, micro-animations |
| 📱 **Responsive** | Fully adaptive layout for mobile, tablet & desktop |
| ♿ **Accessible** | ARIA labels, keyboard navigation, focus management |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repo
git clone https://github.com/GodSonIsBack/tic-tac-toe.git
cd tic-tac-toe

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Project Structure

```
src/
├── Board.jsx       # Square & Row components with win highlighting
├── Game.jsx        # Main game logic, AI, state management, layout
├── index.css       # Full design system (tokens, animations, components)
├── App.css         # Root wrapper styles
└── main.jsx        # React entry point
```

---

## 🎮 How to Play

1. **vs Human** — Two players take turns clicking squares on the same device.
2. **vs AI** — You play as **X**, the Minimax AI plays as **O** (it's unbeatable — try for a draw!).
3. Use **Undo / Redo** buttons or click any entry in the **Move Log** to time-travel.
4. **Next Game** resets the board; **Reset All** also clears the scores.

---

## 🧠 AI — How it Works

The AI uses the classic **Minimax algorithm** with no depth limit (the 3×3 board is small enough):

- Recursively evaluates all possible game states.
- Assigns `+10` for O wins, `-10` for X wins, `0` for draws (adjusted by depth for speed).
- Always picks the move with the highest score → **plays optimally every time**.

---

## 🛠️ Built With

- **[React 19](https://react.dev/)** — UI library
- **[Vite 7](https://vite.dev/)** — Lightning-fast dev server & bundler
- **[MUI Icons](https://mui.com/material-ui/material-icons/)** — Icon library
- **[Orbitron](https://fonts.google.com/specimen/Orbitron)** + **[Inter](https://fonts.google.com/specimen/Inter)** — Google Fonts

---

## 📜 License

[MIT](LICENSE) © 2025 GodSonIsBack
