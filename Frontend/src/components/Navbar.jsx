import { Link, useNavigate } from "react-router-dom";
import { CiUser } from "react-icons/ci";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="h-[70px] w-full px-6 md:px-16 lg:px-24 xl:px-32 
    flex items-center justify-between bg-gradient-to-r 
    from-indigo-700 to-violet-500 shadow-md">

      <Link to="/">
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Task Manager
        </h1>
      </Link>

      {isAuthenticated ? (
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-white text-gray-700 
          text-sm px-5 py-2 rounded-full hover:opacity-90 
          active:scale-95 transition"
        >
          <CiUser size={18} />
          Logout
        </button>
      ) : (
        <Link to="/login">
          <button
            className="bg-white text-gray-700 text-sm 
            px-5 py-2 rounded-full hover:opacity-90 
            active:scale-95 transition"
          >
            Sign In
          </button>
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
