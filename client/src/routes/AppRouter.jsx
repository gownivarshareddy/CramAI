import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import UploadPDF from "../pages/UploadPDF";

import Summary from "../pages/Summary";
import Flashcards from "../pages/Flashcards";
import Quiz from "../pages/Quiz";
import Results from "../pages/Results";

import Profile from "../pages/Profile";
import Tutor from "../pages/Tutor";

import StudyHistory from "../pages/StudyHistory";
import StudySession from "../pages/StudySession";
import Analytics from "../pages/Analytics";

function AppRouter() {

  return (

    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route
        path="/"
        element={<Landing />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* ================= PROTECTED ROUTES ================= */}

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Study History */}
      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <StudyHistory />
          </ProtectedRoute>
        }
      />

      {/* Analytics */}
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* Open Saved Study Session */}
      <Route
        path="/study-session/:id"
        element={
          <ProtectedRoute>
            <StudySession />
          </ProtectedRoute>
        }
      />

      {/* Upload PDF */}
      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <UploadPDF />
          </ProtectedRoute>
        }
      />

      {/* AI Summary */}
      <Route
        path="/summary"
        element={
          <ProtectedRoute>
            <Summary />
          </ProtectedRoute>
        }
      />

      {/* Flashcards */}
      <Route
        path="/flashcards"
        element={
          <ProtectedRoute>
            <Flashcards />
          </ProtectedRoute>
        }
      />

      {/* Quiz */}
      <Route
        path="/quiz"
        element={
          <ProtectedRoute>
            <Quiz />
          </ProtectedRoute>
        }
      />

      {/* Results */}
      <Route
        path="/results"
        element={
          <ProtectedRoute>
            <Results />
          </ProtectedRoute>
        }
      />

      {/* AI Tutor */}
      <Route
        path="/tutor"
        element={
          <ProtectedRoute>
            <Tutor />
          </ProtectedRoute>
        }
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* ================= DEFAULT ROUTE ================= */}

      <Route
        path="*"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>

  );

}

export default AppRouter;