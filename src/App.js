import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./util/AuthContext";
import Navbar from "./components/common/Navbar";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Learn from "./pages/Learn";
import Interactive from "./pages/Interactive";
import Assessments from "./pages/Assessments";
import ManageAssessment from "./pages/ManageAssessment";
import Assessment from "./pages/Assessment";
import ModuleContent from "./pages/ModuleContent";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import Footer from './components/common/Footer';
import Feedback from "./pages/Feedback";
import Leaderboard from "./pages/Leaderboard";
import AdminAnalytics from "./pages/AdminAnalytics";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/auth" element={<AuthPage />} />
          
          <Route 
            path="/learn" 
            element={
              <ProtectedRoute>
                <Learn />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/learn/:slug" 
            element={
              <ProtectedRoute>
                <ModuleContent />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/interactive" 
            element={
              <ProtectedRoute>
                <Interactive />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/assessments" 
            element={
              <ProtectedRoute>
                <Assessments />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/assessments/:id" 
            element={
              <ProtectedRoute>
                <Assessment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/feedback/:id" 
            element={
              <ProtectedRoute>
                <Feedback />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/leaderboard" 
            element={
              <ProtectedRoute>
                <Leaderboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute adminOnly>
                <AdminAnalytics />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/assessments/manage/:id" 
            element={
              <ProtectedRoute adminOnly>
                <ManageAssessment />
              </ProtectedRoute>
            } 
          />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
