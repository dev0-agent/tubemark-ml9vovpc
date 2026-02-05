# Task List

This file shows the current progress of all tasks in this project.
It is automatically updated by dev0 as tasks are completed.

---

## Phase 1

- [x] ✅ **Project Cleanup and Type Definitions**
  Remove unnecessary template files. Create a `types` folder and define the core data structures: `Video`, `Timestamp`, `Tag`, and `Settings`. Define Zod schemas for validation.

- [x] ✅ **Implement LocalStorage Service**
  Create a service module `lib/storage.ts` to handle CRUD operations against `localStorage`. Include error handling (quota exceeded) and a custom React hook `useTubeStore` to expose this data to components. Seed with dummy data if empty.

- [ ] ⏳ **YouTube Player Component**
  Create a `YouTubePlayer` component using `react-youtube` or the native IFrame API. It must accept a `videoId` and expose methods to `seekTo` specific times. Handle loading states and errors gracefully.

## Phase 2

- [ ] ⏳ **Add Video Input Form**
  Build a form component using shadcn/ui `Input` and `Button`. Implement logic to parse YouTube URLs (regex) to extract the Video ID. On submit, create a new Video object and save it to the store.

- [ ] ⏳ **Video Grid Dashboard**
  Create the main dashboard view displaying saved videos in a responsive grid. Use shadcn/ui `Card` components. Show thumbnail (standard YouTube thumbnail URL), title, and tag badges.

- [ ] ⏳ **Video Detail & Watch View**
  Create a dynamic route `/watch/:id`. Layout should have the Player on the left/top and a sidebar/list for Timestamps on the right/bottom. Connect the Player component to the route ID.

- [ ] ⏳ **Timestamp Capture Logic**
  Implement the 'Add Timestamp' functionality in the Watch View. Add a button that reads the Player's current time and opens a dialog/form to add a label/note. Save this to the video's timestamp array.

- [ ] ⏳ **Timestamp Navigation List**
  Render the list of saved timestamps next to the player. Clicking a timestamp item should trigger the Player to seek to that time. Include Edit/Delete actions for each timestamp.

## Phase 3

- [ ] ⏳ **Tagging System**
  Implement a tag management system. Allow users to create tags with colors and assign them to videos. Update the Add Video form and Dashboard to support tag selection and display.

- [ ] ⏳ **Search and Filter**
  Add a search bar and tag filter to the Dashboard. Implement logic to filter the video list based on title matches or selected tags.

## Phase 4

- [ ] ⏳ **Data Export/Import**
  Create a Settings page. Implement 'Export JSON' (download blob) and 'Import JSON' (file reader) functionality to allow users to backup their data.

- [ ] ⏳ **UI Polish and Empty States**
  Add empty states for the Dashboard (no videos) and Watch View (no timestamps). Improve transitions and ensure responsive layout on mobile devices.

---

_Last updated by dev0 automation_
