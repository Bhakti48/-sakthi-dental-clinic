package com.dentalclinic.dental_clinic_backend.repository;

import com.dentalclinic.dental_clinic_backend.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Find all appointments for a specific doctor
    List<Appointment> findByDoctor_DoctorId(Long doctorId);

    // Find all appointments for a specific patient
    List<Appointment> findByPatient_PatientId(Long patientId);
}