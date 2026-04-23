import React from "react";
import { Toaster } from "react-hot-toast";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import LandingPage from "./pages/LandingPages/LandingPage";
import SignUp from "./pages/auth/SignUp";
import Login from "./pages/auth/Login";
import JobSeekerDashboard from "./pages/jobSeeker/JobSeekerDashboard";
import JobsDeatails from "./pages/jobSeeker/JobsDeatails"; 
import SavedJobs from "./pages/jobSeeker/SavedJobs";
import UserProfile from "./pages/jobSeeker/UserProfile";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import JobsPostingForm from "./pages/employer/JobsPostingForm";
import MangeJobs from "./pages/employer/MangeJobs";
import ApplicationViewer from "./pages/employer/ApplicationViewer";
import EmployerProfilePage from "./pages/employer/EmployerProfilePage";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          <Route path="/find-jobs" element={<JobSeekerDashboard />} />
          <Route path="/job/:jobId" element={<JobsDeatails />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/profile" element={<UserProfile />} />

          <Route element={<ProtectedRoutes requiredRole="employer" />}>
            <Route path="/employer-dashboard" element={<EmployerDashboard />} />
            <Route path="/post-job" element={<JobsPostingForm />} />
            <Route path="/manage-jobs" element={<MangeJobs />} />
            <Route path="/applicants" element={<ApplicationViewer />} />
            <Route path="/company-profile" element={<EmployerProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster toastOptions={{ className: "", style: { fontSize: "13px" } }} />
    </AuthProvider>
  );
};

export default App;
