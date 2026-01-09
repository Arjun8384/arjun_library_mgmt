import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { role } = useAuth();

  return (
    <aside className="sidebar">
      <ul>
        {role === "ADMIN" && (
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/members">Members</Link></li>
          </>
        )}

        {role === "LIBRARIAN" && (
          <>
            <li><Link to="/librarian">Dashboard</Link></li>
            <li><Link to="/issue">Issue Book</Link></li>
            <li><Link to="/return">Return Book</Link></li>
          </>
        )}

        {role === "MEMBER" && (
          <li><Link to="/member">My Issued Books</Link></li>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
