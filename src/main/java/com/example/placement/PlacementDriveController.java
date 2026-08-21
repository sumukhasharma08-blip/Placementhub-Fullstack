package com.example.placement;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/placement/drives")
@CrossOrigin(origins = "*")
public class PlacementDriveController {

    @Autowired
    private PlacementDriveRepository driveRepository;

    @GetMapping
    public List<PlacementDrive> getAllDrives() {
        return driveRepository.findAll();
    }

    @PostMapping
    public PlacementDrive addDrive(@RequestBody PlacementDrive drive) {
        return driveRepository.save(drive);
    }
}
