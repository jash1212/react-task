import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = ({ timeLeft }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { dark, setDark } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold">E-Commerce Dashboard</h1>

        <div className="flex items-center gap-6 text-sm">
          <Link to="/products" className="hover:underline">
            Products
          </Link>

          <Link to="/cart" className="hover:underline">
            Cart
          </Link>

          <Link to="/profile" className="hover:underline">
            Profile
          </Link>
 

          <button
            onClick={handleLogout}
            className="bg-black text-white px-3 py-1 rounded-md hover:opacity-90"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;