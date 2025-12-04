# How to Run LearnBite in VS Code

## 🚀 Quick 3-Step Guide

### Step 1: Open Project
1. Open **VS Code**
2. Press `Ctrl + O` (or File → Open Folder)
3. Select folder: `C:\Users\VRINDA\OneDrive\Desktop\tc`

### Step 2: Open Terminal
- Press `` Ctrl + ` `` (backtick key, usually above Tab)
- OR: Terminal → New Terminal from menu

### Step 3: Run Commands

```bash
npm install
```

Wait for installation to complete, then:

```bash
npm run dev
```

✅ Done! Browser will open automatically.

---

## 📋 What You Should See

### After `npm install`:
```
added 234 packages, and audited 235 packages
```

### After `npm run dev`:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
```

---

## ❗ Common Issues

### Issue: "npm is not recognized"
**Fix:** Install Node.js from https://nodejs.org/ and restart VS Code

### Issue: Port 3000 already in use
**Fix:** Change port in `vite.config.js` or close the other program

### Issue: Dependencies won't install
**Fix:** 
1. Delete `node_modules` folder
2. Run `npm install` again

---

## 🎯 Next Steps

Once the app is running:
1. Click **"Start Learning"** to see learner view
2. Click **"Become a Creator"** to see creator dashboard
3. Explore videos, playlists, and courses!

---

📖 **Need more help?** See [VSCODE_SETUP.md](./VSCODE_SETUP.md) for detailed instructions.

