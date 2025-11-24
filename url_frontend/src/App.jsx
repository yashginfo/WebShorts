import "./App.css";
import HomePage from "./components/HomePage";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Admin from "./components/Admin";
import Layout from "./components/Layout";
import AnimatedDashboard from "./components/Dashboard";
import { Toaster } from "react-hot-toast";

function App() {
 
  return (
    <>
     <Toaster position="top-center" reverseOrder={false} />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin/>}/>
          <Route path="/signup" element={<Signup />} />
          <Route path="/render" element={<AnimatedDashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
