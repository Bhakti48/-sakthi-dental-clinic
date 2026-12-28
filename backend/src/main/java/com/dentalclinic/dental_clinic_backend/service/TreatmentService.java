package com.dentalclinic.dental_clinic_backend.service;

import com.dentalclinic.dental_clinic_backend.entity.Appointment;
import com.dentalclinic.dental_clinic_backend.entity.Treatment;
import com.dentalclinic.dental_clinic_backend.repository.AppointmentRepository;
import com.dentalclinic.dental_clinic_backend.repository.TreatmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TreatmentService {

    @Autowired
    private TreatmentRepository treatmentRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    // Get all treatments
    public List<Treatment> getAllTreatments() {
        return treatmentRepository.findAll();
    }

    // Get one treatment by ID
    public Treatment getTreatmentById(Long id) {
        return treatmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Treatment not found with id: " + id));
    }

    // Get all treatments for a specific appointment
    public List<Treatment> getTreatmentsByAppointment(Long appointmentId) {
        return treatmentRepository.findByAppointment_AppointmentId(appointmentId);
    }

    // Create a new treatment for an appointment
    public Treatment createTreatment(Long appointmentId, Treatment treatment) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));

        treatment.setAppointment(appointment);
        return treatmentRepository.save(treatment);
    }

    // Update an existing treatment
    public Treatment updateTreatment(Long id, Treatment updatedTreatment) {
        Treatment existingTreatment = getTreatmentById(id);

        existingTreatment.setTreatmentName(updatedTreatment.getTreatmentName());
        existingTreatment.setCost(updatedTreatment.getCost());
        existingTreatment.setNotes(updatedTreatment.getNotes());

        return treatmentRepository.save(existingTreatment);
    }

    // Delete a treatment
    public void deleteTreatment(Long id) {
        Treatment treatment = getTreatmentById(id);
        treatmentRepository.delete(treatment);
    }
}