import { useEffect, useState } from "react";
import api from "../services/api";

function Departments() {
    const [departments, setDepartments] = useState([]);

    const [department, setDepartment] = useState({
        id: "",
        departmentName: "",
    });

    useEffect(() => {
        getDepartments();
    }, []);

    const getDepartments = async () => {
        const response = await api.get("/departments");
        setDepartments(response.data);
    };

    const handleChange = (e) => {
        setDepartment({
            ...department,
            [e.target.name]: e.target.value,
        });
    };

    const addDepartment = async (e) => {
        e.preventDefault();

        await api.post("/departments", department);

        alert("Department added successfully");

        setDepartment({
            id: "",
            departmentName: "",
        });

        getDepartments();
    };

    return (
        <div className="page">
            <h1>Departments</h1>

            <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2rem",
                marginBottom: "2rem"
            }}>
                {/* Form Section */}
                <div style={{
                    background: "white",
                    padding: "2.5rem",
                    borderRadius: "0.75rem",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #e5e7eb",
                    height: "fit-content"
                }}>
                    <h2 style={{ marginTop: 0, marginBottom: "1.5rem" }}>Add New Department</h2>
                    <form onSubmit={addDepartment}>
                        <div style={{ display: "flex", flexDirection: "column", marginBottom: "1.5rem" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="dept-id">
                                Department ID
                            </label>
                            <input
                                id="dept-id"
                                name="id"
                                placeholder="Enter department ID"
                                value={department.id}
                                onChange={handleChange}
                                required
                                style={{
                                    padding: "0.75rem 1rem",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "0.5rem",
                                    fontSize: "1rem",
                                    fontFamily: "inherit",
                                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                                    boxSizing: "border-box",
                                    width: "100%",
                                    margin: 0
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = "#2563eb";
                                    e.target.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.1)";
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = "#d1d5db";
                                    e.target.style.boxShadow = "none";
                                }}
                            />
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", marginBottom: "2rem" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="dept-name">
                                Department Name
                            </label>
                            <input
                                id="dept-name"
                                name="departmentName"
                                placeholder="Enter department name"
                                value={department.departmentName}
                                onChange={handleChange}
                                required
                                style={{
                                    padding: "0.75rem 1rem",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "0.5rem",
                                    fontSize: "1rem",
                                    fontFamily: "inherit",
                                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                                    boxSizing: "border-box",
                                    width: "100%",
                                    margin: 0
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = "#2563eb";
                                    e.target.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.1)";
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = "#d1d5db";
                                    e.target.style.boxShadow = "none";
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                padding: "0.75rem 2rem",
                                border: "none",
                                cursor: "pointer",
                                borderRadius: "0.5rem",
                                backgroundColor: "#2563eb",
                                color: "white",
                                fontWeight: "600",
                                fontSize: "1rem",
                                transition: "background-color 0.2s ease, box-shadow 0.2s ease",
                                width: "100%"
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = "#1d4ed8";
                                e.target.style.boxShadow = "0 2px 8px rgba(37, 99, 235, 0.3)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = "#2563eb";
                                e.target.style.boxShadow = "none";
                            }}
                        >
                            Add Department
                        </button>
                    </form>
                </div>

                {/* Summary Stats */}
                <div style={{
                    background: "white",
                    padding: "2.5rem",
                    borderRadius: "0.75rem",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #e5e7eb",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center"
                }}>
                    <div style={{ textAlign: "center" }}>
                        <div style={{
                            fontSize: "3.5rem",
                            fontWeight: "700",
                            color: "#2563eb",
                            marginBottom: "0.5rem"
                        }}>
                            {departments.length}
                        </div>
                        <p style={{
                            color: "#6b7280",
                            fontSize: "1.1rem",
                            fontWeight: "500",
                            margin: 0
                        }}>
                            Total Departments
                        </p>
                    </div>
                </div>
            </div>

            {/* Departments Table */}
            <div style={{
                background: "white",
                padding: "2rem",
                borderRadius: "0.75rem",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                border: "1px solid #e5e7eb"
            }}>
                <h2 style={{ marginTop: 0 }}>Departments List</h2>
                <div style={{ overflowX: "auto" }}>
                    <table style={{
                        width: "100%",
                        borderCollapse: "collapse"
                    }}>
                        <thead>
                            <tr>
                                <th style={{
                                    padding: "1.25rem",
                                    textAlign: "left",
                                    fontWeight: "600",
                                    color: "white",
                                    fontSize: "0.95rem",
                                    backgroundColor: "#1f2937",
                                    borderBottom: "2px solid #e5e7eb"
                                }}>
                                    ID
                                </th>
                                <th style={{
                                    padding: "1.25rem",
                                    textAlign: "left",
                                    fontWeight: "600",
                                    color: "white",
                                    fontSize: "0.95rem",
                                    backgroundColor: "#1f2937",
                                    borderBottom: "2px solid #e5e7eb"
                                }}>
                                    Department Name
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {departments.map((dept) => (
                                <tr key={dept.id} style={{
                                    borderBottom: "1px solid #e5e7eb",
                                    transition: "background-color 0.2s ease"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#f9fafb";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "white";
                                }}>
                                    <td style={{
                                        padding: "1rem 1.25rem",
                                        color: "#374151",
                                        fontSize: "0.95rem",
                                        fontWeight: "500"
                                    }}>
                                        {dept.id}
                                    </td>
                                    <td style={{
                                        padding: "1rem 1.25rem",
                                        color: "#374151",
                                        fontSize: "0.95rem"
                                    }}>
                                        {dept.departmentName}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Departments;

