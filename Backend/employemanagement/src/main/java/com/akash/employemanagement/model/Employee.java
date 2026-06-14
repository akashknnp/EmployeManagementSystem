package com.akash.employemanagement.model;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Employee {

    @Id
    private int id;

    private String name;

    private String email;

    private double salary;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;
}
