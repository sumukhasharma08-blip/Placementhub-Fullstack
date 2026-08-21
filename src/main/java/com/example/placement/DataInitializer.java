package com.example.placement;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private PlacementStudentRepository studentRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private PlacementDriveRepository driveRepository;

    @Override
    public void run(String... args) throws Exception {
        if (studentRepository.count() == 0) {
            List<PlacementStudent> students = Arrays.asList(
                new PlacementStudent("Arun Kumar", "arun@gmail.com", "9876543210", "CSBS", 8.7, 2027),
                new PlacementStudent("Bhavna Sharma", "bhavna@gmail.com", "9876543211", "CSE", 9.1, 2027),
                new PlacementStudent("Chetan Verma", "chetan@gmail.com", "9876543212", "IT", 7.9, 2027),
                new PlacementStudent("Divya Reddy", "divya@gmail.com", "9876543213", "ECE", 8.4, 2027),
                new PlacementStudent("Eshwar Rao", "eshwar@gmail.com", "9876543214", "CSBS", 8.2, 2027),
                new PlacementStudent("Farhan Khan", "farhan@gmail.com", "9876543215", "CSE", 8.9, 2027),
                new PlacementStudent("Gauri Patel", "gauri@gmail.com", "9876543216", "MECH", 7.5, 2027),
                new PlacementStudent("Harish Nair", "harish@gmail.com", "9876543217", "CIVIL", 7.8, 2027),
                new PlacementStudent("Isha Gupta", "isha@gmail.com", "9876543218", "IT", 9.3, 2027),
                new PlacementStudent("Jayant Singh", "jayant@gmail.com", "9876543219", "CSE", 8.0, 2027),
                new PlacementStudent("Kavya Joshi", "kavya@gmail.com", "9876543220", "EEE", 8.5, 2027),
                new PlacementStudent("Lokesh Yadav", "lokesh@gmail.com", "9876543221", "CSBS", 7.7, 2027),
                new PlacementStudent("Meera Nambiar", "meera@gmail.com", "9876543222", "CSE", 9.0, 2027),
                new PlacementStudent("Nikhil Menon", "nikhil@gmail.com", "9876543223", "ECE", 8.1, 2027),
                new PlacementStudent("Ojasvi Bhat", "ojasvi@gmail.com", "9876543224", "IT", 8.6, 2027),
                new PlacementStudent("Pooja Hegde", "pooja@gmail.com", "9876543225", "CSBS", 9.4, 2027),
                new PlacementStudent("Qasim Ali", "qasim@gmail.com", "9876543226", "CSE", 7.6, 2027),
                new PlacementStudent("Rohan Das", "rohan@gmail.com", "9876543227", "ECE", 8.3, 2027),
                new PlacementStudent("Sneha Pillai", "sneha@gmail.com", "9876543228", "IT", 8.8, 2027),
                new PlacementStudent("Tarun Saxena", "tarun@gmail.com", "9876543229", "MECH", 7.9, 2027)
            );
            studentRepository.saveAll(students);
            System.out.println(">>> DataInitializer: 20 Placement Students pre-loaded successfully!");
        }

        if (companyRepository.count() == 0) {
            List<Company> companies = Arrays.asList(
                new Company("ABC Technologies", "hr@abc.com", "Bangalore", 6.5, "Java Developer"),
                new Company("GlobalSoft Innovations", "careers@globalsoft.com", "Hyderabad", 8.5, "Software Engineer"),
                new Company("Nexus Data Systems", "recruitment@nexusdata.com", "Pune", 12.0, "Data Engineer"),
                new Company("CloudTech Solutions", "jobs@cloudtech.io", "Gurgaon", 10.0, "Cloud Architect"),
                new Company("CyberSec Labs", "talent@cybersec.com", "Chennai", 9.0, "Security Analyst")
            );
            companyRepository.saveAll(companies);
            System.out.println(">>> DataInitializer: 5 Companies pre-loaded successfully!");
        }

        if (driveRepository.count() == 0) {
            List<PlacementDrive> drives = Arrays.asList(
                new PlacementDrive("ABC Technologies", "2026-09-10", "Java Developer", 7.5, "Bangalore"),
                new PlacementDrive("GlobalSoft Innovations", "2026-09-15", "Software Engineer", 8.0, "Hyderabad"),
                new PlacementDrive("Nexus Data Systems", "2026-09-20", "Data Engineer", 8.5, "Pune"),
                new PlacementDrive("CloudTech Solutions", "2026-09-25", "Cloud Architect", 7.8, "Gurgaon"),
                new PlacementDrive("CyberSec Labs", "2026-10-01", "Security Analyst", 7.5, "Chennai")
            );
            driveRepository.saveAll(drives);
            System.out.println(">>> DataInitializer: 5 Placement Drives pre-loaded successfully!");
        }
    }
}
