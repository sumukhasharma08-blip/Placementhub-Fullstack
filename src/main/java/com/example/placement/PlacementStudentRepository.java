package com.example.placement;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlacementStudentRepository extends JpaRepository<PlacementStudent, Integer> {
}
