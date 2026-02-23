import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/DashBoard";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          
            <Dashboard />
          
        }
      />

      <Route
        path="/products"
        element={
          
            <Products />
          
        }
      />

      <Route
        path="/cart"
        element={
          
            <Cart />
          
        }
      />

      <Route
        path="/profile"
        element={
          
            <Profile />
          
        }
      />
    </Routes>
  );
}

export default App;