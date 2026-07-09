import { Routes, Route } from "react-router-dom";
import Home from "../modules/home/Home";
import MovieList from "../modules/movies/MovieList";
import Login from "../modules/auth/Login";
import AdminDashboard from "../modules/admin/AdminDashboard";
import ProtectedRoute from "./ProtectedRoute";
import SeatSelector from "../components/SeatSelector/SeatSelector";



const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<MovieList />} />
      <Route path="/login" element={<Login />} />
      <Route path="/seats" element={<SeatSelector />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
