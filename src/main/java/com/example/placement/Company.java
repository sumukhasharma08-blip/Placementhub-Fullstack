package com.example.placement;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String email;
    private String location;
    private double packageOffered;
    private String jobRole;

    public Company() {
    }

    public Company(int id, String name, String email, String location, double packageOffered, String jobRole) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.location = location;
        this.packageOffered = packageOffered;
        this.jobRole = jobRole;
    }

    public Company(String name, String email, String location, double packageOffered, String jobRole) {
        this.name = name;
        this.email = email;
        this.location = location;
        this.packageOffered = packageOffered;
        this.jobRole = jobRole;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public double getPackageOffered() {
        return packageOffered;
    }

    public void setPackageOffered(double packageOffered) {
        this.packageOffered = packageOffered;
    }

    public String getJobRole() {
        return jobRole;
    }

    public void setJobRole(String jobRole) {
        this.jobRole = jobRole;
    }
}
