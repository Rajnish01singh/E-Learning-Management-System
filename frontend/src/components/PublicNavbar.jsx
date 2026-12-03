
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function PublicNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
            <div className="container">

                {/* Brand */}
                <Link
                    to="/courses"
                    className="navbar-brand fw-bold"
                    onClick={closeMenu}
                >
                    <span className="text-info">E</span>-Learning LMS
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div
                    className={`collapse navbar-collapse ${
                        menuOpen ? "show" : ""
                    }`}
                >
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

                        <li className="nav-item">
                            <NavLink
                                to="/courses"
                                className="nav-link"
                                onClick={closeMenu}
                            >
                                Browse Courses
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/verify-certificate"
                                className="nav-link"
                                onClick={closeMenu}
                            >
                                Verify Certificate
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/login"
                                className="nav-link"
                                onClick={closeMenu}
                            >
                                Login
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/register"
                                className="btn btn-primary btn-sm px-3 ms-lg-2"
                                onClick={closeMenu}
                            >
                                Register
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default PublicNavbar;
