import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import PrivateRoute from "./components/PrivateRoute";
import CpuScheduling from "./pages/CpuScheduling";
import PageReplacement from "./pages/PageReplacement";
import DiskScheduling from "./pages/DiskScheduling";
import Banker from "./pages/Banker";
import "./index.css";
import Register from "./pages/Register";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>

      <Route path="/dashboard" element={<PrivateRoute>
        <MainLayout />
      </PrivateRoute>}>

        <Route index element={<Home />} />

        <Route path="cpu" element={<CpuScheduling />} />

        <Route path="disk" element={<DiskScheduling />} />

        <Route path="page" element={<PageReplacement />} />

        <Route path="deadlock" element={<Banker />} />

      </Route>
    </Routes>
  );
}

export default App;