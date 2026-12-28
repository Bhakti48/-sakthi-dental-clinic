package com.dentalclinic.dental_clinic_backend.repository;

import com.dentalclinic.dental_clinic_backend.entity.Treatment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TreatmentRepository extends JpaRepository<Treatment, Long> {

    // Find all treatments for a specific appointment
    List<Treatment> findByAppointment_AppointmentId(Long appointmentId);
}