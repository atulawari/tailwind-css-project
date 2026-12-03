# React Admin Dashboard — Tailwind CSS v4

A responsive React Admin Dashboard built with **React**, **Vite**, and **Tailwind CSS v4**, featuring dark/light theme toggling and deployed on GitHub Pages.

🔗 **Live Demo:** [https://github.io](https://github.io)

---

## 🛠️ Tech Stack

- **Frontend:** React (JSX)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Deployment:** GitHub Pages (`gh-pages`)

---

## 📁 Project Structure

```text
tailwind-css-project/
├── public/
├── src/
│   ├── assets/
│   │   └── img/
│   ├── App.css
│   ├── App.jsx
│   ├── DarkLight.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 💻 Local Development Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd tailwind-css-project
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/tailwind-css-project/` (or `http://localhost:5173/`) in your browser.

---

## 🔄 Git & Deployment Workflow

### 1. Push Code Changes to GitHub (`main` branch)

```bash
git add .
git commit -m "Describe your changes"
git push
```

### 2. Deploy Live Site to GitHub Pages (`gh-pages` branch)

```bash
npm run deploy
```

_(Note: `npm run deploy` automatically runs `npm run build` via the `predeploy` script and publishes the `dist/` folder to GitHub Pages.)_

---

## ⚙️ Key Configuration

- **`package.json`:**
  ```json
  "homepage": "https://github.io",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
  ```
- **`vite.config.js`:** Uses `base: '/tailwind-css-project/'` (or `command === 'build' ? '/tailwind-css-project/' : '/'`) so assets resolve properly on GitHub Pages.

---

## 👤 Author

**Atul Awari** — [GitHub Profile](https://github.com)
