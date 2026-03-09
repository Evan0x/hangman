# 🪢 Hangman

A clean, typewriter-noir themed Hangman game built with vanilla HTML, CSS, and JavaScript. No dependencies, no build tools — just open `index.html` and play.

## ✨ Features

- **56 words** across 7 categories: Animals, Countries, Technology, Food, Science, Movies, Sports
- **Keyboard support** — type letters directly, no clicking required
- **Animated SVG gallows** — body parts appear progressively
- **Win / Lose overlay** with replay
- **Fully responsive** — works on mobile
- **Zero dependencies** — pure vanilla JS

## 🚀 Play it

### Locally
```bash
git clone https://github.com/YOUR_USERNAME/hangman.git
cd hangman
# Just open index.html in your browser — no server needed
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### GitHub Pages
1. Push to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Your game will be live at `https://YOUR_USERNAME.github.io/hangman`

## 📁 Project Structure

```
hangman/
├── index.html          # Main HTML
├── css/
│   └── style.css       # Typewriter noir styling
├── js/
│   ├── words.js        # Word bank with categories
│   └── game.js         # Game logic
└── README.md
```

## 🎮 How to Play

- A random word is chosen — you can see how many letters it has
- Guess one letter at a time by clicking a key or pressing a keyboard key
- You get **6 wrong guesses** before the hangman is complete
- Guess all letters correctly to win!

## 🛠️ Customizing Words

Add your own words to `js/words.js`:

```js
{ word: "javascript", category: "Technology" },
```

Any word works — the game handles word length automatically.

## 📄 License

MIT — do whatever you want with it.
