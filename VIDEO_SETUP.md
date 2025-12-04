# Video Setup Guide

## Current Video URLs

The app currently uses sample video URLs for demonstration. These videos may be long or may not load properly in all browsers.

## Using Your Own Videos

### Option 1: Use Local Videos

1. Create a `public/videos` folder in your project
2. Add your video files (MP4 format recommended)
3. Update video URLs in `src/utils/storage.js`:
   ```javascript
   videoUrl: '/videos/your-video.mp4'
   ```

### Option 2: Use Video Hosting Services

Upload your videos to:
- **YouTube** (use embed URLs)
- **Vimeo** (use direct video URLs)
- **Cloudinary** (free tier available)
- **AWS S3** (or similar cloud storage)

Then update the `videoUrl` in `src/utils/storage.js`

### Option 3: Use Shorter Sample Videos

For testing, you can use these shorter sample video URLs:

```javascript
// Short video (10 seconds)
videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'

// Or use a video from internet archive
videoUrl: 'https://archive.org/download/ElephantsDream/ed_hd.mp4'
```

## Recommended Video Specs for Bite-Sized Learning

- **Duration**: 30-90 seconds
- **Format**: MP4 (H.264 codec)
- **Resolution**: 720p or 1080p
- **File Size**: Under 10MB for quick loading

## Testing Video Playback

1. Open the app in your browser
2. Click on any video card in the feed
3. The video player should open and start playing
4. Test controls: play/pause, volume, progress bar, fullscreen

## Troubleshooting

### Videos Won't Play

- Check browser console for errors (F12)
- Ensure video URLs are accessible (no CORS issues)
- Try different video formats (MP4 works best)
- Check video codec compatibility

### Videos Take Too Long to Load

- Use shorter videos (under 1 minute)
- Compress videos before uploading
- Use a CDN for video hosting
- Consider video streaming for longer content

## Adding New Videos

When creating videos through the Creator Dashboard:

1. Upload video to your hosting service
2. Copy the direct video URL
3. Paste it in the "Video URL" field when uploading
4. The video will be saved and playable immediately

## Video Player Features

The video player includes:
- ✅ Play/Pause controls
- ✅ Volume control
- ✅ Progress bar with seeking
- ✅ Fullscreen mode
- ✅ Auto-completion tracking
- ✅ Time display
- ✅ Mobile-responsive

Enjoy your bite-sized learning experience! 🎬

