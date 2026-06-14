import { Link, useLocation } from "react-router-dom";

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav style={{
            backgroundColor: "#1f2937",
            padding: "0",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            position: "sticky",
            top: 0,
            zIndex: 50,
            borderBottom: "2px solid #2563eb"
        }}>
            <div style={{
                maxWidth: "1280px",
                margin: "0 auto",
                padding: "0 1.5rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                height: "70px"
            }}>
                <h2 style={{
                    color: "white",
                    margin: 0,
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    letterSpacing: "-0.5px"
                }}>
                    Employee Management
                </h2>

                <div style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "center",
                    flex: 1,
                    justifyContent: "flex-end"
                }}>
                    <Link
                        to="/"
                        style={{
                            color: isActive("/") ? "#2563eb" : "#d1d5db",
                            textDecoration: "none",
                            fontWeight: isActive("/") ? "600" : "500",
                            fontSize: "1rem",
                            padding: "0.5rem 0",
                            borderBottom: isActive("/") ? "2px solid #2563eb" : "2px solid transparent",
                            transition: "all 0.3s ease",
                            cursor: "pointer"
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive("/")) {
                                e.target.style.color = "white";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive("/")) {
                                e.target.style.color = "#d1d5db";
                            }
                        }}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/employees"
                        style={{
                            color: isActive("/employees") ? "#2563eb" : "#d1d5db",
                            textDecoration: "none",
                            fontWeight: isActive("/employees") ? "600" : "500",
                            fontSize: "1rem",
                            padding: "0.5rem 0",
                            borderBottom: isActive("/employees") ? "2px solid #2563eb" : "2px solid transparent",
                            transition: "all 0.3s ease",
                            cursor: "pointer"
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive("/employees")) {
                                e.target.style.color = "white";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive("/employees")) {
                                e.target.style.color = "#d1d5db";
                            }
                        }}
                    >
                        Employees
                    </Link>

                    <Link
                        to="/add-employee"
                        style={{
                            color: isActive("/add-employee") ? "#2563eb" : "#d1d5db",
                            textDecoration: "none",
                            fontWeight: isActive("/add-employee") ? "600" : "500",
                            fontSize: "1rem",
                            padding: "0.5rem 0",
                            borderBottom: isActive("/add-employee") ? "2px solid #2563eb" : "2px solid transparent",
                            transition: "all 0.3s ease",
                            cursor: "pointer"
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive("/add-employee")) {
                                e.target.style.color = "white";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive("/add-employee")) {
                                e.target.style.color = "#d1d5db";
                            }
                        }}
                    >
                        Add Employee
                    </Link>

                    <Link
                        to="/departments"
                        style={{
                            color: isActive("/departments") ? "#2563eb" : "#d1d5db",
                            textDecoration: "none",
                            fontWeight: isActive("/departments") ? "600" : "500",
                            fontSize: "1rem",
                            padding: "0.5rem 0",
                            borderBottom: isActive("/departments") ? "2px solid #2563eb" : "2px solid transparent",
                            transition: "all 0.3s ease",
                            cursor: "pointer"
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive("/departments")) {
                                e.target.style.color = "white";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive("/departments")) {
                                e.target.style.color = "#d1d5db";
                            }
                        }}
                    >
                        Departments
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
