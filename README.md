# Arcade To-Do App

A fully functional, retro-arcade-themed To-Do application built with React and Tailwind CSS. The project has been completely overhauled from a modern glassmorphism design to an 8-bit aesthetic, complete with neon colors, pixel fonts, and CRT scanline effects.

## 🚀 New Features & Arcade Updates

- **Retro Aesthetic**: Total UI overhaul featuring dark modes, chunky borders, `Press Start 2P` fonts, and scanline overlays to mimic classic CRT arcade monitors.
- **Maps (Categories)**: Tasks are now sorted into custom "Maps" (like levels in a game). You can create new maps and jump between them to see different task lists.
- **Time Limits (Due Dates)**: Tasks now support precise time limits. Using a datetime picker, you can assign deadlines down to the minute.
- **Calendar Sidebar**: A visual calendar sits on the left of your screen. Days with pending tasks are highlighted, and clicking a day filters the list to show only tasks due then.
- **Drag-and-Drop**: Retained the smooth drag-and-drop reordering functionality from `@dnd-kit`, now styled to match the blocky retro theme.
- **Persistence**: All tasks, due dates, and custom Maps are saved securely to `localStorage` so you never lose your progress.

## 🛠️ Tools & Technologies Used

- **React (via Vite)**: For building the UI components and managing application state.
- **Tailwind CSS**: A utility-first CSS framework heavily customized to generate neon colors and blocky shadows without custom CSS files (mostly).
- **@dnd-kit**: A modern, lightweight drag-and-drop toolkit for React.
- **Google Fonts**: Utilizing `Press Start 2P` and `VT323` for authentic pixelated typography.

## 📂 Project Structure

```text
├── index.html            # Main HTML entry point, imports retro fonts
├── tailwind.config.js    # Tailwind configuration including custom neon colors
└── src/
    ├── index.css         # Custom CRT scanline effects and arcade utility classes
    ├── App.jsx           # Main state management for Maps, Todos, and Layout
    └── components/
        ├── Calendar.jsx  # Left sidebar calendar component
        ├── MapSelector.jsx # UI for managing and switching task categories
        ├── TodoInput.jsx # Input field supporting specific datetime selection
        ├── TodoList.jsx  # Sortable list container
        ├── TodoItem.jsx  # Individual task item with retro checkboxes and due date displays
        └── FilterBar.jsx # Bottom status bar acting as an arcade HUD
```

## ⚙️ Setup Instructions

**Prerequisites:** You must have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository**.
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
