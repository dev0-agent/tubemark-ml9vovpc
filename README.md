# TubeMark

> Your personal, local-first YouTube curator and timestamp manager.

TubeMark is a client-side application that helps you build a personal library of YouTube videos. Unlike standard playlists, TubeMark focuses on deep engagement—allowing you to save specific timestamps, write notes, and organize content with tags, all without a backend server.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **Icons:** Lucide React
- **Persistence:** LocalStorage (Custom Hooks)
- **Validation:** Zod
- **Video Engine:** YouTube IFrame API

## Features

- 📺 **Video Manager:** Import videos via URL and organize them in a grid.
- ⏱️ **Smart Timestamps:** Capture specific moments in a video while watching.
- 📝 **Notes & Comments:** Add context to your bookmarks.
- 🏷️ **Tagging System:** Organize your library with custom tags.
- 🔍 **Search & Filter:** Quickly find content by tag or text.
- 🔒 **Local & Private:** No database. All data lives in your browser's LocalStorage.
- 💾 **Backup Ready:** Export and Import your library as JSON.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd tubemark
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to start curating.

## Documentation

- See [TASKLIST.md](./TASKLIST.md) for the development roadmap.
- See [LEARNINGS.md](./LEARNINGS.md) for technical decisions and notes.
- See [.dev0/RULES.md](./.dev0/RULES.md) for coding standards.