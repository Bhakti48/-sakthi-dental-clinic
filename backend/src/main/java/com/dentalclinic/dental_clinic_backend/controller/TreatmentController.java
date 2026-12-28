package com.dentalclinic.dental_clinic_backend.controller;

import com.dentalclinic.dental_clinic_backend.entity.Treatment;
import com.dentalclinic.dental_clinic_backend.service.TreatmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TreatmentController {

    @Autowired
    private TreatmentService treatmentService;

    // GET /api/treatments - get all treatments
    @GetMapping("/treatments")
    public List<Treatment> getAllTreatments() {
        return treatmentService.getAllTreatments();
    }

    // GET /api/treatments/{id} - get one treatment
    @GetMapping("/treatments/{id}")
    public Treatment getTreatmentById(@PathVariable Long id) {
        return treatmentService.getTreatmentById(id);
    }

    // GET /api/appointments/{appointmentId}/treatments - get all treatments for an appointment
    @GetMapping("/appointments/{appointmentId}/treatments")
    public List<Treatment> getTreatmentsByAppointment(@PathVariable Long appointmentId) {
        return treatmentService.getTreatmentsByAppointment(appointmentId);
    }

    // POST /api/appointments/{appointmentId}/treatments - add a treatment to an appointment
    @PostMapping("/appointments/{appointmentId}/treatments")
    public Treatment createTreatment(@PathVariable Long appointmentId, @RequestBody Treatment treatment) {
        return treatmentService.createTreatment(appointmentId, treatment);
    }

    // PUT /api/treatments/{id} - update a treatment
    @PutMapping("/treatments/{id}")
    public Treatment updateTreatment(@PathVariable Long id, @RequestBody Treatment treatment) {
        return treatmentService.updateTreatment(id, treatment);
    }

    // DELETE /api/treatments/{id} - delete a treatment
    @DeleteMapping("/treatments/{id}")
    public void deleteTreatment(@PathVariable Long id) {
        treatmentService.deleteTreatment(id);
    }
}