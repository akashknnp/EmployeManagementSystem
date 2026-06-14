package com.akash.employemanagement.model;


import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Department {


    @Id
    private int id;

    private String departmentName;
}
