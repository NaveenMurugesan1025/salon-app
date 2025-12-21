import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="navbar-logo">Glow Beauty Salon</h2>
            <div className="links-container">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/services" className="nav-link">Services</Link>
                <Link to="/book" className="nav-link">Book</Link>
                <Link to="/admin" className="nav-link">Admin</Link>
            </div>
            <style>{`
                .navbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 10px 20px;
                    background-color: #f8f8f8;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }
                .navbar-logo {
                    font-size: 24px;
                    color: #333;
                }
                .links-container {
                    display: flex;
                    gap: 15px;
                    box-sizing: border-box;
                }
                .nav-link {
                    text-decoration: none;
                    color: #333;
                    font-size: 18px;
                }
                .nav-link:hover {
                    color: #007BFF;
                }
            `}</style>
        </nav>
    );

}