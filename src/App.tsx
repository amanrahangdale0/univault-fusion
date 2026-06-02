import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import LoginPage from "@/pages/LoginPage";
import NotFound from "@/pages/NotFound";
import { Suspense, lazy } from "react";

// Lazy load pages for better performance
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminUserManagement = lazy(() => import("@/pages/admin/AdminUserManagement"));
const StudentDashboard = lazy(() => import("@/pages/student/StudentDashboard"));
const FacultyDashboard = lazy(() => import("@/pages/faculty/FacultyDashboard"));

const queryClient = new QueryClient();

function RootRedirect() {
  const { user, role, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!user) return <Navigate to="/login" replace />;
  if (role) return <Navigate to={`/${role}`} replace />;
  return <Navigate to="/login" replace />;
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                </Suspense>
              }
            />
            <Route
              path="/admin/users"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminUserManagement />
                  </ProtectedRoute>
                </Suspense>
              }
            />
            
            {/* Faculty Routes */}
            <Route
              path="/faculty"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <ProtectedRoute allowedRoles={["faculty"]}>
                    <FacultyDashboard />
                  </ProtectedRoute>
                </Suspense>
              }
            />
            
            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <ProtectedRoute allowedRoles={["student"]}>
                    <StudentDashboard />
                  </ProtectedRoute>
                </Suspense>
              }
            />
            
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
