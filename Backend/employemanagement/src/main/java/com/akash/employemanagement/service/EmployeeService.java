package com.akash.employemanagement.service;
import com.akash.employemanagement.model.Employee;
import com.akash.employemanagement.repo.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepo repo;

    public Employee addEmployee(Employee employee) {
        return repo.save(employee);
    }

    public List<Employee> getEmployees() {
        return repo.findAll();
    }

    public Employee getEmployeeById(int id) {
        return repo.findById(id).orElse(null);
    }

    public Employee updateEmployee(int id, Employee employee) {
        Employee existing = repo.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(employee.getName());
            existing.setEmail(employee.getEmail());
            existing.setDepartment(employee.getDepartment());
            existing.setSalary(employee.getSalary());

            return repo.save(existing);
        }

        return null;
    }

    public String deleteEmployee(int id) {
        repo.deleteById(id);
        return "Employee deleted successfully";
    }

    public List<Employee> getEmployeesByDepartment(int departmentId){
        return repo.findByDepartmentId(departmentId);
    }
}
