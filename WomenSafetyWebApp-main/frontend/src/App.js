import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./App.css";

// Pages & Components
import NotFound from "./Components/Errors/404";
import Home from "./pages/Home";
import HeroCaro from "./pages/HeroCaro";
import AboutUs2 from "./pages/AboutUs2";
import ContactUs from "./Components/ContactUs";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Emergency from "./pages/Emergency";
import Report from "./pages/Report";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Incident from "./pages/IncidentReport";
import CloseFile from "./pages/CloseFile";
import ChatScreen from "./pages/ChatScreen";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/caro" element={<HeroCaro />} />
        <Route path="/about" element={<AboutUs2 />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={<Report />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/chat" element={<ChatScreen />} />

        {/* Dashboard with nested routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="incident" element={<Incident />} />
          <Route path="closedreport" element={<CloseFile />} />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Toaster />
    </Router>
  );
}

export default App;
