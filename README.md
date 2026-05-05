# TaskFlow - Professional Todo App ✓

A modern, user-friendly todo application built with React and Vite. TaskFlow helps you stay organized and productive with an intuitive interface, full CRUD operations, and persistent local storage.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with a clean, intuitive input interface
- ✏️ **Edit Tasks** - Update task descriptions with inline editing
- 🗑️ **Delete Tasks** - Remove completed or unwanted tasks
- ✓ **Mark Complete** - Toggle tasks as complete/incomplete with visual feedback
- 💾 **Persistent Storage** - All tasks are automatically saved to localStorage

### Smart Filtering
- **All Tasks** - View your complete task list
- **Active Tasks** - Focus on what needs to be done
- **Completed Tasks** - Review your accomplishments
- **Live Statistics** - See task counts at a glance

### User Experience
- 🎨 **Beautiful Design** - Modern UI with soft colors, smooth animations, and shadows
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ⌨️ **Keyboard Shortcuts** - Press Enter to add tasks, Esc to cancel edits
- 🔔 **Toast Notifications** - Get feedback on actions (add, update, delete)
- ✨ **Smooth Animations** - Delightful interactions and transitions
- 🎯 **Focus Mode** - Click task text to edit, with keyboard shortcuts for quick action

### Code Quality
- 🏗️ **Component-Based** - Modular, reusable React components
- 🪝 **React Hooks** - Built with `useState` and `useEffect` best practices
- 📝 **Well-Commented** - Clean, readable code perfect for learning
- ♿ **Accessible** - Semantic HTML and ARIA labels for better accessibility

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/taskflow.git
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📖 How to Use

### Adding a Task
1. Type your task in the input field at the top
2. Press **Enter** or click the **+ Add Task** button
3. Your task appears in the list

### Editing a Task
1. Click on the task text you want to edit
2. Edit the text in the input field
3. Press **Enter** to save or **Esc** to cancel
4. Or use the edit (✎) button and confirm buttons

### Completing a Task
- Click the checkbox next to any task to mark it complete
- Completed tasks show strikethrough text and appear faded
- Uncheck to mark as incomplete again

### Deleting a Task
1. Click the delete (🗑) button on the task
2. Confirm the deletion when prompted
3. The task is permanently removed

### Filtering Tasks
- Click **All** to see all tasks
- Click **Active** to see only incomplete tasks
- Click **Completed** to see finished tasks
- View task counts in the statistics section

## 🏗️ Project Structure

```
taskflow/
├── src/
│   ├── components/
│   │   ├── TaskInput.jsx      # Input form for new tasks
│   │   ├── TaskList.jsx       # Task list container
│   │   ├── TaskItem.jsx       # Individual task component
│   │   ├── TaskFilter.jsx     # Filter and stats controls
│   │   └── Toast.jsx          # Notification system
│   ├── hooks/
│   │   ├── useLocalStorage.js # localStorage synchronization
│   │   └── useToast.js        # Toast notification hook
│   ├── App.jsx               # Main app component with CRUD logic
│   ├── App.css               # Component and layout styles
│   ├── index.css             # Global styles and CSS variables
│   └── main.jsx              # React entry point
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🎨 Design Features

### Color Palette
- **Primary**: Purple (#6c63ff) - Main actions and accents
- **Success**: Teal (#43c59e) - Completed tasks
- **Accent**: Red (#ff6b6b) - Destructive actions
- **Background**: Soft gradient (light blue to lavender)
- **Text**: Dark gray (#1e1e2e) for readability

### Typography
- **Headers**: Bold, large sizes for hierarchy
- **Body**: Clean, readable sans-serif font (Inter)
- **Line height**: Optimized for comfortable reading (1.6)

### Spacing & Layout
- **Consistent margins** - Using CSS variables for uniform spacing
- **Maximum width** - Content is centered and constrained for readability
- **Responsive padding** - Adjusts for different screen sizes
- **Gap-based layouts** - Flexbox with consistent gaps

### Interactive Elements
- **Hover effects** - Visual feedback on interactive elements
- **Focus states** - Clear indication for keyboard navigation
- **Loading states** - Visual feedback during interactions
- **Transition animations** - Smooth 0.2s–0.35s transitions
- **Deleted state** - Confirmation dialog before removal

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Enter** | Add new task (from input field) |
| **Enter** | Save task edit |
| **Esc** | Cancel task edit |

## 🔧 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement (HMR).

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally before deploying.

### Lint
```bash
npm run lint
```
Check code quality and style with ESLint.

## 📱 Responsive Design

The app is optimized for all screen sizes:

- **Desktop** (1024px+): Full layout with visible action buttons
- **Tablet** (768px–1023px): Adjusted spacing and button sizes
- **Mobile** (<768px): Touch-friendly interface with always-visible actions

## 🧠 Learning Outcomes

This project teaches:

- **React Basics**: Functional components and hooks
- **State Management**: `useState` for local state
- **Side Effects**: `useEffect` for initialization
- **Custom Hooks**: Creating reusable logic (`useLocalStorage`, `useToast`)
- **Component Composition**: Building modular UIs
- **CSS Best Practices**: Variables, flexbox, responsive design
- **localStorage API**: Persisting data in the browser
- **Event Handling**: Form submissions and keyboard events
- **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and select your repository
4. Vercel automatically configures the build settings
5. Click "Deploy" and your app is live!

### Deploy to Netlify
1. Build the project: `npm run build`
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

### Deploy to GitHub Pages
1. Add to `package.json`: `"homepage": "https://yourusername.github.io/taskflow"`
2. Install `gh-pages`: `npm install --save-dev gh-pages`
3. Add scripts to `package.json`:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
4. Run: `npm run deploy`

## 💡 Future Enhancements

- ⏰ **Due Dates** - Set deadlines for tasks
- 🏷️ **Categories/Tags** - Organize tasks by category
- 🎯 **Priority Levels** - Mark tasks as high/medium/low priority
- 📊 **Statistics Dashboard** - View productivity metrics
- 🌙 **Dark Mode** - Theme toggle for night mode
- 👥 **Collaboration** - Share and sync with other users
- 📝 **Notes** - Add detailed notes to tasks
- 🔔 **Reminders** - Get notified about upcoming tasks
- 📱 **Mobile App** - React Native version for iOS/Android
- 🔄 **Sync** - Cloud storage integration (Firebase, Supabase)

## 🐛 Troubleshooting

### Tasks not saving?
- Check browser console for errors (F12)
- Verify localStorage isn't full
- Try clearing browser cache and reloading

### Tasks lost after refresh?
- This shouldn't happen - localStorage should persist
- Check if the browser allows localStorage for this domain
- Look at browser settings or privacy mode

### Styling issues on mobile?
- Try clearing the browser cache
- Check if viewport meta tag is in index.html
- Test in Chrome DevTools device emulation

## 📄 License

This project is open source and available under the MIT License. See the LICENSE file for more information.

## 🙋 Contributing

Contributions are welcome! Here's how to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🎓 Author

Created as a portfolio project for a first-year college student. Perfect for learning React fundamentals!

## 📞 Support

- Open an issue on GitHub for bugs and feature requests
- Check existing issues before creating a new one
- Provide clear descriptions and steps to reproduce

---

**Happy organizing! Keep tasks flowing with TaskFlow!** ✓
