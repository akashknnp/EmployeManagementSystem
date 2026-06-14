import { useEffect, useState } from "react";
import api from "../services/api";
import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

function Dashboard() {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [stats, setStats] = useState({
        totalEmployees: 0,
        totalDepartments: 0,
        averageSalary: 0,
        highestSalary: 0,
    });
    const [chartData, setChartData] = useState({
        departmentDistribution: [],
        salaryDistribution: [],
    });

    const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const empResponse = await api.get("/employees");
            const deptResponse = await api.get("/departments");

            setEmployees(empResponse.data);
            setDepartments(deptResponse.data);

            // Calculate stats
            const totalEmployees = empResponse.data.length;
            const totalDepartments = deptResponse.data.length;
            const totalSalary = empResponse.data.reduce((sum, emp) => sum + (emp.salary || 0), 0);
            const averageSalary = totalEmployees > 0 ? Math.round(totalSalary / totalEmployees) : 0;
            const highestSalary = totalEmployees > 0 ? Math.max(...empResponse.data.map((e) => e.salary || 0)) : 0;

            setStats({
                totalEmployees,
                totalDepartments,
                averageSalary,
                highestSalary,
            });

            // Prepare chart data
            const deptMap = {};
            empResponse.data.forEach((emp) => {
                const deptName = emp.department?.departmentName || "Unassigned";
                deptMap[deptName] = (deptMap[deptName] || 0) + 1;
            });

            const departmentDistribution = Object.entries(deptMap).map(([name, count]) => ({
                name,
                employees: count,
            }));

            // Salary distribution
            const salaryRanges = {
                "0-50K": 0,
                "50K-100K": 0,
                "100K-150K": 0,
                "150K+": 0,
            };

            empResponse.data.forEach((emp) => {
                const salary = emp.salary || 0;
                if (salary < 50000) salaryRanges["0-50K"]++;
                else if (salary < 100000) salaryRanges["50K-100K"]++;
                else if (salary < 150000) salaryRanges["100K-150K"]++;
                else salaryRanges["150K+"]++;
            });

            const salaryDistribution = Object.entries(salaryRanges).map(([range, count]) => ({
                name: range,
                count,
            }));

            setChartData({
                departmentDistribution,
                salaryDistribution,
            });
        } catch (error) {
            console.log(error);
        }
    };

    const recentEmployees = employees.slice(-5).reverse();

    return (
        <div className="page">
            <h1>Dashboard</h1>

            {/* Stats Grid */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.5rem",
                marginBottom: "2rem"
            }}>
                {/* Total Employees Card */}
                <div style={{
                    background: "white",
                    padding: "2rem",
                    borderRadius: "0.75rem",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #e5e7eb",
                    borderLeft: "4px solid #2563eb"
                }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "start"
                    }}>
                        <div>
                            <p style={{
                                margin: "0 0 0.5rem 0",
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                fontWeight: "500"
                            }}>
                                Total Employees
                            </p>
                            <h2 style={{
                                margin: 0,
                                fontSize: "2.5rem",
                                fontWeight: "700",
                                color: "#2563eb"
                            }}>
                                {stats.totalEmployees}
                            </h2>
                        </div>
                        <div style={{
                            fontSize: "2.5rem",
                            color: "#2563eb",
                            opacity: 0.2
                        }}>
                            👥
                        </div>
                    </div>
                </div>

                {/* Total Departments Card */}
                <div style={{
                    background: "white",
                    padding: "2rem",
                    borderRadius: "0.75rem",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #e5e7eb",
                    borderLeft: "4px solid #10b981"
                }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "start"
                    }}>
                        <div>
                            <p style={{
                                margin: "0 0 0.5rem 0",
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                fontWeight: "500"
                            }}>
                                Total Departments
                            </p>
                            <h2 style={{
                                margin: 0,
                                fontSize: "2.5rem",
                                fontWeight: "700",
                                color: "#10b981"
                            }}>
                                {stats.totalDepartments}
                            </h2>
                        </div>
                        <div style={{
                            fontSize: "2.5rem",
                            color: "#10b981",
                            opacity: 0.2
                        }}>
                            🏢
                        </div>
                    </div>
                </div>




                {/* Salary Distribution */}

            </div>

            {/* Recent Employees Section */}
            <div style={{
                background: "white",
                padding: "2rem",
                borderRadius: "0.75rem",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                border: "1px solid #e5e7eb"
            }}>
                <h2 style={{ marginTop: 0, marginBottom: "1.5rem" }}>Recent Employees</h2>
                {recentEmployees.length > 0 ? (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}>
                            <thead>
                                <tr>
                                    <th style={{
                                        padding: "1rem 1.25rem",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "white",
                                        fontSize: "0.9rem",
                                        backgroundColor: "#1f2937",
                                        borderBottom: "2px solid #e5e7eb"
                                    }}>
                                        Name
                                    </th>
                                    <th style={{
                                        padding: "1rem 1.25rem",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "white",
                                        fontSize: "0.9rem",
                                        backgroundColor: "#1f2937",
                                        borderBottom: "2px solid #e5e7eb"
                                    }}>
                                        Email
                                    </th>
                                    <th style={{
                                        padding: "1rem 1.25rem",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "white",
                                        fontSize: "0.9rem",
                                        backgroundColor: "#1f2937",
                                        borderBottom: "2px solid #e5e7eb"
                                    }}>
                                        Department
                                    </th>
                                    <th style={{
                                        padding: "1rem 1.25rem",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "white",
                                        fontSize: "0.9rem",
                                        backgroundColor: "#1f2937",
                                        borderBottom: "2px solid #e5e7eb"
                                    }}>
                                        Salary
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentEmployees.map((emp) => (
                                    <tr
                                        key={emp.id}
                                        style={{
                                            borderBottom: "1px solid #e5e7eb",
                                            transition: "background-color 0.2s ease"
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = "#f9fafb";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = "white";
                                        }}
                                    >
                                        <td style={{
                                            padding: "1rem 1.25rem",
                                            color: "#374151",
                                            fontSize: "0.95rem",
                                            fontWeight: "500"
                                        }}>
                                            {emp.name}
                                        </td>
                                        <td style={{
                                            padding: "1rem 1.25rem",
                                            color: "#374151",
                                            fontSize: "0.95rem"
                                        }}>
                                            {emp.email}
                                        </td>
                                        <td style={{
                                            padding: "1rem 1.25rem",
                                            color: "#374151",
                                            fontSize: "0.95rem"
                                        }}>
                                            {emp.department?.departmentName || "N/A"}
                                        </td>
                                        <td style={{
                                            padding: "1rem 1.25rem",
                                            color: "#374151",
                                            fontSize: "0.95rem",
                                            fontWeight: "600",
                                            color: "#2563eb"
                                        }}>
                                            ${emp.salary?.toLocaleString() || "0"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p style={{ color: "#6b7280", textAlign: "center" }}>No employees found</p>
                )}
            </div>
        </div>
    );
}

export default Dashboard;

