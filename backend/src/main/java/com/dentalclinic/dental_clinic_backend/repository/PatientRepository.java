package com.dentalclinic.dental_clinic_backend.repository;

import com.dentalclinic.dental_clinic_backend.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {

}