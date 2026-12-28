package com.dentalclinic.dental_clinic_backend.service;

import com.dentalclinic.dental_clinic_backend.entity.Appointment;
import com.dentalclinic.dental_clinic_backend.entity.Doctor;
import com.dentalclinic.dental_clinic_backend.entity.Patient;
import com.dentalclinic.dental_clinic_backend.repository.AppointmentRepository;
import com.dentalclinic.dental_clinic_backend.repository.DoctorRepository;
import com.dentalclinic.dental_clinic_backend.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    // How far ahead a patient is allowed to book
    private static final int MAX_DAYS_AHEAD = 90;

    // Get all appointments
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // Get one appointment by ID
    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
    }

    // Get all appointments for a specific doctor
    public List<Appointment> getAppointmentsByDoctor(Long doctorId) {
        return appointmentRepository.findByDoctor_DoctorId(doctorId);
    }

    // Get all appointments for a specific patient
    public List<Appointment> getAppointmentsByPatient(Long patientId) {
        return appointmentRepository.findByPatient_PatientId(patientId);
    }

    // Create a new appointment
    public Appointment createAppointment(Long patientId, Long doctorId, Appointment appointment) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));

        validateAppointmentDate(appointment.getAppointmentDate());

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setStatus("SCHEDULED");

        return appointmentRepository.save(appointment);
    }

    // Checks that the appointment date is not in the past and not too far ahead
    private void validateAppointmentDate(LocalDate date) {
        if (date == null) {
            throw new RuntimeException("Appointment date is required.");
        }

        LocalDate today = LocalDate.now();

        if (date.isBefore(today)) {
            throw new RuntimeException("Appointment date cannot be in the past.");
        }

        if (date.isAfter(today.plusDays(MAX_DAYS_AHEAD))) {
            throw new RuntimeException("Appointments can only be booked up to " + MAX_DAYS_AHEAD + " days in advance.");
        }
    }

    // Update appointment status (e.g. SCHEDULED -> COMPLETED or CANCELLED)
    public Appointment updateAppointmentStatus(Long id, String status) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

    // Delete an appointment
    public void deleteAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointmentRepository.delete(appointment);
    }
}