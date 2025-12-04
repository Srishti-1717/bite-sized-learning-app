# VS Code Setup & Running Guide

## Step-by-Step Instructions to Run LearnBite in VS Code

### Step 1: Open Project in VS Code

1. Open **Visual Studio Code**
2. Go to **File** → **Open Folder** (or press `Ctrl + K` then `Ctrl + O`)
3. Navigate to: `C:\Users\VRINDA\OneDrive\Desktop\tc`
4. Click **Select Folder**

### Step 2: Open Integrated Terminal

You have three options:

**Option A:**
- Press `` Ctrl + ` `` (backtick key, usually above Tab)

**Option B:**
- Go to **Terminal** → **New Terminal** from the menu

**Option C:**
- Right-click in the file explorer → **Open in Integrated Terminal**

### Step 3: Install Dependencies

In the terminal, run:

```bash
npm install
```

This will install all required packages. Wait for it to complete (may take 1-2 minutes).

**What you'll see:**
```
added 234 packages, and audited 235 packages in 45s
```

### Step 4: Start the Development Server

In the same terminal, run:

```bash
npm run dev
```

**What you'll see:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open in Browser

The app will automatically open in your default browser. If it doesn't:

1. Look at the terminal output
2. Copy the URL (usually `http://localhost:3000`)
3. Paste it in your browser's address bar
4. Press Enter

### Step 6: View the App

You should see the **LearnBite** landing page with:
- "Start Learning" button
- "Become a Creator" button
- Beautiful gradient background

## Quick Commands Reference

| Action | Command |
|--------|---------|
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview production build | `npm run preview` |

## Troubleshooting

### ❌ Problem: "npm is not recognized"

**Solution:**
- Install Node.js from https://nodejs.org/
- Restart VS Code after installation
- Verify with: `node --version` in terminal

### ❌ Problem: Port 3000 already in use

**Solution 1:** Kill the process using port 3000
```bash
# In PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

**Solution 2:** Change port in `vite.config.js`
```js
server: {
  port: 3001,  // Change to any available port
}
```

### ❌ Problem: Dependencies won't install

**Solution:**
1. Delete `node_modules` folder (if exists)
2. Delete `package-lock.json` (if exists)
3. Run `npm install` again
4. If still fails, try: `npm cache clean --force` then `npm install`

### ❌ Problem: "Cannot find module"

**Solution:**
- Make sure you ran `npm install`
- Check that you're in the correct directory (`tc` folder)
- Try deleting `node_modules` and reinstalling

### ❌ Problem: App loads but looks broken

**Solution:**
1. Check browser console for errors (F12 → Console tab)
2. Make sure all dependencies installed correctly
3. Try hard refresh: `Ctrl + F5` or `Ctrl + Shift + R`

## VS Code Extensions (Optional but Recommended)

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets** - Code snippets
2. **Prettier - Code formatter** - Auto-format code
3. **ESLint** - Code linting
4. **Tailwind CSS IntelliSense** - Tailwind autocomplete
5. **Auto Rename Tag** - Auto-rename paired tags

To install:
1. Click Extensions icon (left sidebar, or `Ctrl + Shift + X`)
2. Search for extension name
3. Click **Install**

## File Structure Overview

```
tc/
├── src/                    # Source code
│   ├── pages/             # Page components
│   ├── components/        # Reusable components
│   └── utils/             # Helper functions
├── package.json           # Dependencies
└── vite.config.js         # Vite configuration
```

## Stopping the Server

To stop the development server:
- Go to the terminal
- Press `Ctrl + C`
- Confirm with `Y` if prompted

## Next Steps After Running

1. **As a Learner:**
   - Click "Start Learning"
   - Browse videos in the feed
   - Create a playlist
   - Try a micro-course

2. **As a Creator:**
   - Click "Become a Creator"
   - Upload a video (test with placeholder data)
   - Create a micro-course

## Need Help?

- Check browser console for errors (F12)
- Check VS Code terminal for error messages
- All data is stored in browser localStorage (persists across refreshes)

## Success Indicators

✅ Terminal shows: `Local: http://localhost:3000/`
✅ Browser opens automatically
✅ Landing page displays correctly
✅ No errors in terminal or browser console

You're all set! 🚀

