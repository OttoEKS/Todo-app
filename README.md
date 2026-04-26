# React + Tailwind CSS To-Do App

A clean, modern, and fully functional To-Do application built with React and Tailwind CSS. This project demonstrates state management, drag-and-drop functionality, and local storage persistence.

## 🚀 Features

- **Add Tasks**: Easily add new tasks to your list.
- **Inline Editing**: Double-click on any task text to quickly edit it inline.
- **Mark as Complete**: Toggle tasks as complete or incomplete with a smooth visual transition (strikethrough and color changes).
- **Delete Tasks**: Remove individual tasks using the hover-reveal delete button.
- **Filter Tasks**: View All, Active, or Completed tasks seamlessly.
- **Clear Completed**: One-click removal of all finished tasks.
- **Drag-and-Drop**: Reorder your tasks dynamically using the drag handle on the left of each item.
- **Persistence**: All tasks and their current order are saved to `localStorage`, so your data persists even after refreshing the page.

## 🛠️ Tools & Technologies Used

- **React (via Vite)**: For building the UI components and managing application state. Vite provides an extremely fast development server and optimized build process.
- **Tailwind CSS**: A utility-first CSS framework used for styling the app, ensuring a clean, minimal, and responsive design without writing custom CSS files (mostly).
- **@dnd-kit**: A modern, lightweight, and accessible drag-and-drop toolkit for React. We use `@dnd-kit/core`, `@dnd-kit/sortable`, and `@dnd-kit/utilities` to enable task reordering.
- **Lucide React**: For beautiful, crisp SVG icons (e.g., drag handle, checkmark, delete cross).

## 📂 Project Structure

```text
├── index.html            # Main HTML entry point
├── package.json          # Project metadata and dependencies
├── vite.config.js        # Vite build configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration for Tailwind
└── src/
    ├── main.jsx          # React initialization and DOM mounting
    ├── index.css         # Base Tailwind imports and global utility classes
    ├── App.jsx           # Main application state and drag-and-drop context
    └── components/
        ├── TodoInput.jsx # Input field for adding tasks
        ├── TodoList.jsx  # Wrapper for the sortable list
        ├── TodoItem.jsx  # Individual task item (handles drag, edit, toggle, delete)
        └── FilterBar.jsx # Bottom bar with task count, filters, and clear button
```

## 💻 How It Works

1. **State Management**: The core state is managed in `App.jsx` using the `useState` hook. The state is initialized by reading from `localStorage`.
2. **Persistence**: A `useEffect` hook listens for any changes to the `todos` array and automatically updates `localStorage`.
3. **Drag and Drop**: `@dnd-kit` wraps the `TodoList` in a `DndContext` and `SortableContext`. Each `TodoItem` is equipped with a `useSortable` hook to handle drag events and provide the necessary transform styles.
4. **Filtering**: The active filter state (`all`, `active`, `completed`) determines which tasks are passed down to the `TodoList` component.
5. **Editing**: `TodoItem` maintains its own local `isEditing` state. When double-clicked, it swaps the text span for an input field. On blur or enter key, it commits the change back to the main state in `App.jsx`.

## ⚙️ Setup Instructions

**Prerequisites:** You must have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository** (if you haven't already).
2. **Navigate to the project folder**:
   ```bash
   cd To-do_app
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and visit the local URL provided in the terminal (usually `http://localhost:5173`).
