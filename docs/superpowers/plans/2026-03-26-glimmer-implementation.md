# Glimmer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full-screen, immersive PWA that auto-plays a stream of curated "life moments" with visual cross-fades and ambient audio.

**Architecture:** A React-based single-page application centered around a "Stream Engine." This engine manages a queue of "Moments" (image, audio, story), handling pre-fetching and synchronized transitions for visuals and sound.

**Tech Stack:** React (Vite), Tailwind CSS, Framer Motion (Animations), Howler.js (Audio), Lucide React (Icons), Vite PWA Plugin.

---

### Task 1: Project Initialization & Core Structure

**Files:**
- Create: `package.json` (via vite)
- Create: `tailwind.config.js`
- Create: `src/App.tsx`
- Create: `src/main.tsx`

- [ ] **Step 1: Initialize Vite Project with React and TypeScript**

Run: `pnpm create vite . --template react-ts` (or npm/yarn equivalent)

- [ ] **Step 2: Install Dependencies**

Run: `pnpm install tailwindcss postcss autoprefixer framer-motion howler lucide-react`
Run: `npx tailwindcss init -p`

- [ ] **Step 3: Configure Tailwind for Full-Screen Layout**

Modify `tailwind.config.js` to ensure we have colors and custom animations if needed. Ensure `index.css` has:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #000;
}
```

- [ ] **Step 4: Verify Basic App Rendering**

Run: `pnpm run dev`
Expected: Default Vite page renders without scrollbars.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "chore: initial project setup with vite, tailwind, and motion"
```

---

### Task 2: Data Model & Mock Content

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/moments.ts`

- [ ] **Step 1: Define the Moment Type**

```typescript
export interface Moment {
  id: string;
  title: string;
  story: string;
  author: string;
  location: string;
  imageUrl: string;
  audioUrl: string;
  accentColor: string;
}
```

- [ ] **Step 2: Create Mock Data**

Provide 3-5 high-quality Unsplash image URLs and placeholder audio URLs (using freely available nature sounds).

- [ ] **Step 3: Commit**

```bash
git add src/types/index.ts src/data/moments.ts
git commit -m "feat: define moment types and mock data"
```

---

### Task 3: The Stream Engine (State Management)

**Files:**
- Create: `src/hooks/useStreamEngine.ts`

- [ ] **Step 1: Implement the useStreamEngine Hook**

This hook should manage:
- `currentMomentIndex`
- `isPaused`
- `next()` function to advance the stream.
- An `useEffect` to trigger `next()` every 15 seconds (default).

- [ ] **Step 2: Add Pre-fetching Logic**

The hook should maintain a "pre-fetch" set that loads the image of the *next* moment in the background.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useStreamEngine.ts
git commit -m "feat: implement core stream engine hook"
```

---

### Task 4: Immersive Visuals (Framer Motion)

**Files:**
- Create: `src/components/VisualLayer.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Build VisualLayer Component**

Use `AnimatePresence` and `motion.div` to handle cross-fading between moments.
Apply a subtle `scale` animation (1.0 to 1.1 over 15s) for the Ken Burns effect.

```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={moment.id}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1, scale: 1.1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 4, ease: "easeInOut" }}
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(${moment.imageUrl})` }}
  />
</AnimatePresence>
```

- [ ] **Step 2: Integrate into App**

- [ ] **Step 3: Commit**

```bash
git add src/components/VisualLayer.tsx src/App.tsx
git commit -m "feat: add immersive visual layer with cross-fades"
```

---

### Task 5: Ambient Audio Layer (Howler.js)

**Files:**
- Create: `src/components/AudioLayer.tsx`

- [ ] **Step 1: Build AudioLayer Component**

Use Howler.js to manage audio instances.
When `moment` changes:
1. Fade out the current track (1-2s).
2. Load and fade in the new track (3-5s).
3. Ensure tracks loop.

- [ ] **Step 2: Add Volume/Mute Control**

Provide a simple toggle that persists state.

- [ ] **Step 3: Commit**

```bash
git add src/components/AudioLayer.tsx
git commit -m "feat: integrate ambient audio with cross-fading"
```

---

### Task 4: The Vanishing UI (Invisibility Logic)

**Files:**
- Create: `src/hooks/useInactivity.ts`
- Create: `src/components/OverlayUI.tsx`

- [ ] **Step 1: Create useInactivity Hook**

Detect mouse movement or touch and set an `isVisible` state to false after 5s of inactivity.

- [ ] **Step 2: Implement OverlayUI**

Wrap UI elements (Title, Read More icon, Controls) in a `motion.div` that fades based on the `isVisible` state.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useInactivity.ts src/components/OverlayUI.tsx
git commit -m "feat: add invisibility logic for the UI"
```

---

### Task 5: The "Deep Dive" Side Panel

**Files:**
- Create: `src/components/StoryPanel.tsx`

- [ ] **Step 1: Build the Side Panel**

A slide-in panel (Framer Motion) that shows the `story`, `location`, and `author`.
Use a semi-transparent blur background (`backdrop-blur-md`).

- [ ] **Step 2: Add Toggle Interaction**

Connect the "i" icon in `OverlayUI` to open/close this panel. Pause the stream when the panel is open.

- [ ] **Step 3: Commit**

```bash
git add src/components/StoryPanel.tsx
git commit -m "feat: add story side panel for deep dives"
```

---

### Task 6: Glimmer Poster (Sharing Tool)

**Files:**
- Create: `src/components/SharePoster.tsx`
- Install: `html2canvas`

- [ ] **Step 1: Build the Poster Template**

A hidden DOM element that replicates the current moment with beautiful, large typography for the story.

- [ ] **Step 2: Implement Image Capture**

Use `html2canvas` to render the template to a downloadable PNG or trigger the Web Share API.

- [ ] **Step 3: Commit**

```bash
git add src/components/SharePoster.tsx
git commit -m "feat: add glimmer poster sharing tool"
```

---

### Task 7: PWA Configuration

**Files:**
- Modify: `vite.config.ts`
- Create: `public/manifest.json`

- [ ] **Step 1: Install Vite PWA Plugin**

Run: `pnpm install -D vite-plugin-pwa`

- [ ] **Step 2: Configure Manifest and Service Worker**

Ensure icons and theme colors are set. Enable "standalone" display mode.

- [ ] **Step 3: Commit**

```bash
git add vite.config.ts public/
git commit -m "chore: configure PWA for standalone full-screen support"
```

---

### Task 8: Final Polish & Verification

- [ ] **Step 1: Review Transitions**

Ensure audio and visual fades are perfectly synchronized.

- [ ] **Step 2: Responsive Check**

Verify full-screen behavior on mobile (portrait/landscape) and desktop.

- [ ] **Step 3: Accessibility Audit**

Add ARIA labels to buttons and ensure keyboard navigation works.
