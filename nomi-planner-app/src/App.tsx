import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ProjectsList } from './components/projects/ProjectsList';
import { ClientsList } from './components/clients/ClientsList';
import { Calendar } from './components/calendar/Calendar';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function Dashboard() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'calendar' | 'projects' | 'clients'>('calendar');

  return (
    <div className="min-h-screen bg-bg">
      <nav className="bg-white border-b border-border px-6 py-4 shadow-custom">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📐</span>
            <h1 className="text-2xl font-bold text-text">Nomi Planner</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-text-light">{user?.email}</span>
            <button onClick={signOut} className="btn btn-secondary btn-sm">
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-4 py-3 font-semibold transition-all ${
                activeTab === 'calendar'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-light hover:text-text'
              }`}
            >
              📅 Calendar
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-3 font-semibold transition-all ${
                activeTab === 'projects'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-light hover:text-text'
              }`}
            >
              📋 Projects
            </button>
            <button
              onClick={() => setActiveTab('clients')}
              className={`px-4 py-3 font-semibold transition-all ${
                activeTab === 'clients'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-light hover:text-text'
              }`}
            >
              👥 Clients
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'calendar' ? (
        <Calendar />
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'projects' ? <ProjectsList /> : <ClientsList />}
        </main>
      )}
    </div>
  );
}

function AppRoutes() {
  const { initialize, initialized } = useAuth();

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">📐</div>
          <p className="text-text-light">Initializing...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#1E1B3A',
              boxShadow: '0 10px 25px rgba(124,92,252,.12)',
            },
            success: {
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
