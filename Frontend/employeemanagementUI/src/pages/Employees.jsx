import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Employees() {

    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        getEmployees();
    }, []);

    const getEmployees = async () => {
        try {
            const response = await api.get("/employees");
            setEmployees(response.data);
        } catch (error) {
            console.log(error);
            alert("Failed to fetch employees");
        }
    };


    const deleteEmployee = async (id) => {

        if (!window.confirm("Delete employee?")) {
            return;
        }

        try {
            await api.delete(`/employees/${id}`);
            getEmployees();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="page">
            <h1>Employees</h1>

            <div className="overflow-x-auto">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Salary</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.email}</td>
                                <td>${emp.salary.toLocaleString()}</td>
                                <td>{emp.department?.departmentName}</td>
                                <td>
                                    <div className="table-actions">
                                        <button
                                            className="btn-danger"
                                            onClick={() => deleteEmployee(emp.id)}
                                        >
                                            Delete
                                        </button>
                                        <button onClick={() => navigate(`/edit-employee/${emp.id}`)}>
                                            Edit
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Employees;
