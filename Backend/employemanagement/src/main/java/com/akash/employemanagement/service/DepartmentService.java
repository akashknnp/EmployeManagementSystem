package com.akash.employemanagement.service;

import com.akash.employemanagement.model.Department;
import com.akash.employemanagement.model.Employee;
import com.akash.employemanagement.repo.DepartmentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {
    @Autowired
    private DepartmentRepo repo;

    public Department addDepartment(Department department) {
        return repo.save(department);
    }

    public List<Department> getDepartments() {
        return repo.findAll();
    }

    public Department getDepartmentById(int id) {
        return repo.findById(id).orElse(null);
    }

    public Department updateDepartment(int id, Department department) {

        Department existing = repo.findById(id).orElse(null);

        if(existing != null){
            existing.setDepartmentName(department.getDepartmentName());
            return repo.save(existing);
        }

        return null;
    }

    public String deleteDepartment(int id){
        repo.deleteById(id);
        return "Department Deleted Successfully";
    }


}
