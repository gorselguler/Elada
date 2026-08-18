import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicOnlyRoute from './components/routes/PublicOnlyRoute';
import ProtectedRoute from './components/routes/ProtectedRoute';
import AppLayout from './layouts/AppLayout';

import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import SetupProfile from './pages/SetupProfile';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              <PublicOnlyRoute>
                <LandingPage />
              </PublicOnlyRoute>
            } 
          />
          <Route 
            path="/login" 
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicOnlyRoute>
                <Register />
              </PublicOnlyRoute>
            } 
          />

          <Route 
            path="/setup-profile" 
            element={
              <ProtectedRoute>
                <SetupProfile />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/explore" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/messages" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-sm">
                      <h2 className="text-2xl font-black text-slate-900 mb-2">Direct 1-on-1 Messages</h2>
                      <p className="text-slate-500 text-sm">Real-time peer communication channel will be populated here.</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/create-campaign" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="max-w-3xl mx-auto px-4 py-16 text-center">
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-sm">
                      <h2 className="text-2xl font-black text-slate-900 mb-2">Create New Initiative</h2>
                      <p className="text-slate-500 text-sm">Campaign builder with target amount and milestones.</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } 
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
