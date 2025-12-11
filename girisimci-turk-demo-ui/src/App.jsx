import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import MainLayout from "./components/MainLayout";
import CoursesPage from "./pages/CoursesPage";
import MyCoursesPage from "./pages/MyCoursesPage";
import PaymentPage from "./pages/PaymentPage"; 
import LiveLessonRequestPage from "./pages/LiveLessonRequestPage";
import StudentLiveLessonsPage from "./pages/StudentLiveLessonsPage";
import InstructorPanelPage from "./pages/InstructorPanelPage";


function ProtectedRoute({ children }) {
  const { auth } = useAuth();
  return auth ? children : <Navigate to="/login" />;
}

function Dashboard() {
  const { auth } = useAuth();
  return <h2>Hoş geldin {auth?.fullName}</h2>;
}

export default function App() {
  return (
    <Routes>

      <Route path="/login" element={<LoginPage />} />

      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout><Dashboard /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/courses" element={
        <ProtectedRoute>
          <MainLayout><CoursesPage /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/payment" element={
        <ProtectedRoute>
          <MainLayout><PaymentPage /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/my-courses" element={
        <ProtectedRoute>
          <MainLayout><MyCoursesPage /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/live-lesson" element={
        <ProtectedRoute>
          <MainLayout><LiveLessonRequestPage /></MainLayout>
        </ProtectedRoute>
      } />

      <Route
        path="/live-lesson/my"
        element={
          <ProtectedRoute>
            <MainLayout><StudentLiveLessonsPage /></MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/instructor-panel"
        element={
          <ProtectedRoute>
            <MainLayout><InstructorPanelPage /></MainLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}
