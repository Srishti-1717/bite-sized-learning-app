# Quick Start Guide

## Getting Started

This is a **working prototype** of LearnBite - a bite-sized learning platform.

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

## First Steps

### As a Learner:

1. Click **"Start Learning"** on the landing page
2. Browse the feed with pre-loaded sample videos
3. Click on any video card to view details (placeholder player)
4. Navigate to **"Playlists"** in the navbar to create custom learning playlists
5. Check out featured micro-courses on the feed
6. Click a micro-course to see the full course view with progress tracking

### As a Creator:

1. Click **"Become a Creator"** on the landing page
2. Use the **"Upload New Video"** button to add educational content
3. Fill in video details (title, description, tags, etc.)
4. Create **Micro-Courses** by combining multiple videos
5. View your analytics (views, likes, courses)

## Features Demonstrated

✅ **Learner Feed** - Instagram-style scrollable feed
✅ **Video Upload** - Creator dashboard with upload interface
✅ **Tagging System** - Topics, skill levels, and tags
✅ **Micro-Courses** - Structured learning paths
✅ **Learning Playlists** - Custom video collections
✅ **Progress Tracking** - Course completion tracking
✅ **AI Insights** - Mock AI recommendations (UI only)
✅ **Quizzes** - Practice quizzes for courses

## Data Storage

This prototype uses **localStorage** for data persistence:
- All data is stored in your browser
- Clearing browser data will reset the app
- No backend/server required for the prototype

## Customization

- Edit `src/utils/storage.js` to modify default sample data
- Customize colors in `tailwind.config.js`
- Modify components in `src/components/` and `src/pages/`

## Notes

- Video playback is simulated (placeholder)
- AI features show UI but don't have actual AI logic
- Authentication is simplified (no real login)
- All data persists in localStorage

## Troubleshooting

**Port already in use?**
- Change port in `vite.config.js` or kill the process using port 3000

**Dependencies not installing?**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

**App not loading?**
- Check browser console for errors
- Ensure all dependencies installed correctly
- Try clearing browser cache

