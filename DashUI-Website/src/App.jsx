import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/register";
import LoginPage from "./pages/login";
import LandingPage from "./pages/index";
import ForgotPasswordPage from "./pages/forgotPass";
import DashboardPage from "./pages/dashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/forgotPassword" element={<ForgotPasswordPage/>} />
        <Route path="/DashboardPage" element={<DashboardPage/>} />
      </Routes>
    </>
  );
}

export default App;