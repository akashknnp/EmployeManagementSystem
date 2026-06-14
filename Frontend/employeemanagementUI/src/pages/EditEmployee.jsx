import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        salary: "",
        departmentId: "",
    });

    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        getEmployee();
        getDepartments();
    }, []);

    const getEmployee = async () => {
        const response = await api.get(`/employees/${id}`);

        setEmployee({
            name: response.data.name,
            email: response.data.email,
            salary: response.data.salary,
            departmentId: response.data.department?.id,
        });
    };

    const getDepartments = async () => {
        const response = await api.get("/departments");
        setDepartments(response.data);
    };

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value,
        });
    };

    const updateEmployee = async (e) => {
        e.preventDefault();

        const data = {
            name: employee.name,
            email: employee.email,
            salary: employee.salary,
            department: {
                id: employee.departmentId,
            },
        };

        await api.put(`/employees/${id}`, data);
        alert("Employee updated successfully");
        navigate("/employees");
    };

    return (
        <div className="page">
            <h1>Edit Employee</h1>

            <div style={{
                maxWidth: "900px",
                margin: "0 auto",
                background: "white",
                padding: "2.5rem",
                borderRadius: "0.75rem",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                border: "1px solid #e5e7eb"
            }}>
                <form onSubmit={updateEmployee}>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "2rem",
                        marginBottom: "2rem"
                    }}>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="name">
                                Full Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={employee.name}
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

                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="email">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={employee.email}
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

                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="salary">
                                Salary
                            </label>
                            <input
                                id="salary"
                                name="salary"
                                type="number"
                                value={employee.salary}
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

                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "0.75rem",
                                fontWeight: "600",
                                color: "#374151",
                                fontSize: "0.95rem"
                            }} htmlFor="departmentId">
                                Department
                            </label>
                            <select
                                id="departmentId"
                                name="departmentId"
                                value={employee.departmentId}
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
                            >
                                <option value="">Select Department</option>
                                {departments.map((dept) => (
                                    <option key={dept.id} value={dept.id}>
                                        {dept.departmentName}
                                    </option>
                                ))}
                            </select>
                        </div>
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
                        Update Employee
                    </button>
                </form>
            </div>
        </div>
    );
}

export default EditEmployee;

