# Five Years, Infinite Memories ❤️

A romantic, responsive anniversary website built with React + Vite.

## Run locally
1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in this folder.
4. Run `npm install`
5. Run `npm run dev`
6. Open the local URL shown by Vite.

## Personalize it
Open `src/main.jsx` and edit the `CONFIG` object:
- `yourName`
- `partnerName`
- `startDate` (YYYY-MM-DD)
- `photos` captions
- `letter`

The gallery is already populated with your five uploaded photos in the requested order. Slot 2 is intentionally blank. To replace a photo, update the matching file in `public/photos/`.
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`
- `memory-4.jpg`
- `memory-5.jpg`
- `memory-6.jpg`

Use JPG/PNG/WebP images. Keep the names exactly as above, or change the paths in CONFIG.
The music toggle is currently a visual placeholder; add your chosen licensed/personal audio file and wire an `<audio>` element if you want actual playback.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Framework: Vite (usually detected automatically).
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click Deploy.

You can also deploy with the Vercel CLI: `npm i -g vercel`, then run `vercel` in this folder.

## Before sharing
- Test on mobile.
- Replace all sample text and photos.
- Check the date and spelling.
- Keep the repository private if you prefer not to expose your personal photos publicly; note that a deployed website's assets are still accessible to visitors.
