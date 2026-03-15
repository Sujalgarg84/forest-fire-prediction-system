package com.ffmcs.repository;

import com.ffmcs.entity.Incident;
import com.ffmcs.entity.IncidentStatus;
import com.ffmcs.entity.Severity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, Long> {
    List<Incident> findBySeverity(Severity severity);
    List<Incident> findByStatus(IncidentStatus status);
    
    @Query("SELECT i FROM Incident i ORDER BY i.createdAt DESC")
    List<Incident> findAllOrderByCreatedAtDesc();
}
