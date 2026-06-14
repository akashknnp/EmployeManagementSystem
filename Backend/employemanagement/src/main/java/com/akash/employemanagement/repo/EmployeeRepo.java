package com.akash.employemanagement.repo;

import com.akash.employemanagement.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface EmployeeRepo extends JpaRepository<Employee,Integer> {
    List<Employee> findByDepartmentId(int departmentId);
}
