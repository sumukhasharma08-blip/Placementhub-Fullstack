package com.example.placement;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/placement/students")
@CrossOrigin(origins = "*")
public class PlacementStudentController {

    @Autowired
    private PlacementStudentRepository studentRepository;

    @GetMapping
    public List<PlacementStudent> getAllStudents() {
        return studentRepository.findAll();
    }

    @PostMapping
    public PlacementStudent addStudent(@RequestBody PlacementStudent student) {
        return studentRepository.save(student);
    }
}
