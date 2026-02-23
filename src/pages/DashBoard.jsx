import { useEffect, useState } from "react";
import Navbar from "../components/NAvbar";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const session = JSON.parse(localStorage.getItem("session"));

      if (!session) {
        clearInterval(interval);
        logout();
        navigate("/");
        return;
      }

      const remaining = session.expiresAt - Date.now();

      if (remaining <= 0) {
        clearInterval(interval);
        logout();
        navigate("/");
      } else {
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        setTimeLeft(`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar timeLeft={timeLeft} />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-4">
          Welcome, {user?.name}
        </h2>

        <p className="text-gray-600">
          This is your dashboard. Use the navigation above to explore products, manage your cart, or update your profile.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;