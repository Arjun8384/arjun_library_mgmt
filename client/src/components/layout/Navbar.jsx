import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2>Library Management</h2>
      {user && (
        <button onClick={logout}>
          Logout ({user.role})
        </button>
      )}
    </nav>
  );
};

export default Navbar;
