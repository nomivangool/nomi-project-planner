# Nomi Project Planner

A modern, full-stack project planning and time tracking web application built with React, TypeScript, and Supabase.

## 🎯 Features

### Core Functionality
- **User Authentication** - Secure email/password authentication with session persistence
- **Hierarchical Structure** - Organized as Client > Project > Task
- **Interactive Calendar** - Weekly calendar view with drag-and-drop time blocks
- **Time Block Management** - Create, edit, resize, and delete time blocks
- **Client Management** - Full CRUD operations for clients
- **Project Management** - Full CRUD operations for projects linked to clients
- **Real-time Sync** - Data syncs automatically via Supabase

### Calendar Features
- **Drag & Drop** - Drag projects from sidebar to create time blocks
- **Move Blocks** - Drag existing blocks to reschedule
- **Resize Blocks** - Drag bottom edge to adjust duration (snaps to 0.5h increments)
- **Edit Blocks** - Click blocks to edit details, mark as done, or delete
- **Current Time Indicator** - Visual red line showing current time
- **Week Navigation** - Previous, Next, and Today buttons
- **Completion Tracking** - Mark blocks as done with visual checkmark badge

### UI/UX Features
- **Color Coding** - Custom colors for clients and projects
- **Toast Notifications** - Feedback for all actions
- **Smooth Animations** - Transitions for drag, resize, and state changes
- **Responsive Design** - Works on desktop and laptop screens
- **Loading States** - Visual feedback during operations
- **Empty States** - Helpful messages when no data exists

## 🛠 Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first styling
- **@dnd-kit** - Drag and drop functionality
- **@headlessui/react** - Accessible UI components
- **React Router** - Client-side routing
- **@tanstack/react-query** - Data fetching and caching
- **Zustand** - Auth state management
- **React Hot Toast** - Toast notifications
- **date-fns** - Date manipulation

### Backend
- **Supabase** - PostgreSQL database with built-in auth
- **Row Level Security (RLS)** - Data isolation per user
- **Real-time subscriptions** - Live data updates

## 📁 Project Structure

```
nomi-planner-app/
├── src/
│   ├── components/
│   │   ├── auth/              # Login, Register, ProtectedRoute
│   │   ├── calendar/          # Calendar, Grid, Block, Sidebar, BlockModal
│   │   ├── clients/           # ClientsList, ClientModal
│   │   └── projects/          # ProjectsList, ProjectCard, ProjectModal
│   ├── hooks/                 # Custom React hooks (useAuth, useProjects, etc.)
│   ├── lib/
│   │   ├── supabase.ts       # Supabase client configuration
│   │   └── constants.ts       # Colors, hours, days
│   ├── store/
│   │   └── authStore.ts      # Zustand auth store
│   ├── types/                # TypeScript type definitions
│   ├── utils/                # Utility functions (date, calculations)
│   ├── App.tsx               # Main app component with routing
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles and Tailwind config
├── public/                    # Static assets
├── .env.local                # Environment variables (not in repo)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ (v24.13.1 recommended)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   cd nomi-project-planner-main/nomi-planner-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase database**

   Run the SQL schema file in your Supabase SQL editor:
   - Navigate to your Supabase project dashboard
   - Go to SQL Editor
   - Execute the schema from `../supabase-schema-v2.sql`

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📊 Database Schema

### Tables

#### `clients`
- User-specific client information
- Includes contact details, company, notes
- Color coding for visual organization

#### `projects`
- Linked to clients via `client_id`
- Tracks hours budget, rate, deadline
- Color coding inherited or custom

#### `tasks`
- Optional task breakdown within projects
- Database structure exists (UI not yet implemented)

#### `blocks`
- Time blocks on the calendar
- Links to projects and optionally tasks
- Tracks date, start time, duration, completion status

### Security
- **Row Level Security (RLS)** enabled on all tables
- Users can only access their own data
- Automatic `user_id` injection on insert
- Foreign key constraints ensure data integrity

## 🎨 Customization

### Colors
Edit `src/lib/constants.ts` to modify the color palette:
```typescript
export const COLORS = [
  '#7C5CFC', // Purple
  '#F59E0B', // Orange
  // ... add more colors
];
```

### Calendar Hours
Modify calendar working hours in `src/lib/constants.ts`:
```typescript
export const HOURS_START = 7;  // 7 AM
export const HOURS_END = 20;   // 8 PM
```

### Styling
- Tailwind utilities: `src/index.css`
- Color theme: `tailwind.config.js`
- CSS variables: `:root` in `index.css`

## 📝 Usage

### Creating Your First Project

1. **Create a Client**
   - Navigate to "Clients" tab
   - Click "+ New Client"
   - Fill in client details
   - Save

2. **Create a Project**
   - Navigate to "Projects" tab
   - Click "+ New Project"
   - Select the client from dropdown
   - Set project type (Fixed/Hourly)
   - Enter hours budget and rate
   - Optional: Set deadline and notes
   - Save

3. **Schedule Time Blocks**
   - Navigate to "Calendar" tab
   - Find your project in the right sidebar
   - Drag the project card to a calendar time slot
   - The block is created with 1 hour default duration

4. **Manage Time Blocks**
   - **Resize**: Drag the bottom edge of a block
   - **Move**: Drag the block to a new time/day
   - **Edit**: Click the block to open edit modal
   - **Complete**: Click block → "Mark Done"
   - **Delete**: Click block → "Delete" button

## 🧪 Testing

A comprehensive testing guide is available in [../TESTING.md](../TESTING.md) with:
- Feature-by-feature test cases
- Edge case scenarios
- Browser compatibility checklist
- Performance testing guidelines

Quick smoke test:
```bash
1. Register a new user
2. Create a client
3. Create a project under that client
4. Drag project to calendar
5. Resize the block
6. Click block to edit
7. Mark as done
8. Verify changes persist after refresh
```

## 🔧 Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint
```bash
npm run lint
```

## 🚧 Future Enhancements

### Planned Features
- **Tasks UI** - Interface for managing tasks within projects (database exists)
- **Reports & Statistics** - Revenue tracking, time analysis, project progress
- **Warnings System** - Alerts for deadlines and hour limits
- **PDF Export** - Generate project reports
- **Excel Export** - Export time tracking data
- **Email Notifications** - Deadline reminders
- **Mobile App** - React Native version
- **Real-time Collaboration** - Multi-user project sharing
- **Time Tracking Timer** - Start/stop actual work sessions
- **Invoice Generation** - Automated billing
- **Integrations** - Google Calendar, Slack, etc.
- **Dark Mode** - Theme switcher
- **Custom Branding** - White-label options

### Known Limitations
- Calendar currently shows 7 AM - 8 PM only
- Blocks limited to 0.5h - 8h duration range
- No multi-user collaboration yet
- No mobile-optimized view yet
- Tasks table exists but UI not implemented

## 🐛 Troubleshooting

### Dev Server Won't Start
- Ensure Node.js v18+ is installed
- Delete `node_modules` and run `npm install` again
- Check for port conflicts (default: 5173)

### Supabase Connection Errors
- Verify environment variables in `.env.local`
- Check Supabase project is active
- Ensure RLS policies are enabled

### Authentication Issues
- Clear browser cookies and localStorage
- Check Supabase Auth settings (email confirmations, etc.)
- Verify user exists in Supabase Auth dashboard

### Drag and Drop Not Working
- Ensure JavaScript is enabled
- Try different browser
- Check browser console for errors

### Data Not Persisting
- Check browser network tab for failed API calls
- Verify Supabase RLS policies are correct
- Ensure user is authenticated

## 📄 License

This project is private and proprietary.

## 👤 Author

Nomi

## 🤝 Support

For issues or questions:
- Check [../TESTING.md](../TESTING.md) for troubleshooting
- Review browser console for error messages
- Verify Supabase dashboard for database issues

---

Built with ❤️ using React, TypeScript, and Supabase
