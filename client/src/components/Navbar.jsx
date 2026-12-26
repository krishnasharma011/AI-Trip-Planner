
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="brand">
                AI Trip Planner
            </NavLink>

            <div className="nav-links">
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/create">
                    + Plan Trip
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
