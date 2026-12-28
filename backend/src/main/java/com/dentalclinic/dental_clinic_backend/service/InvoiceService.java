package com.dentalclinic.dental_clinic_backend.service;

import com.dentalclinic.dental_clinic_backend.entity.Appointment;
import com.dentalclinic.dental_clinic_backend.entity.Invoice;
import com.dentalclinic.dental_clinic_backend.entity.Treatment;
import com.dentalclinic.dental_clinic_backend.repository.AppointmentRepository;
import com.dentalclinic.dental_clinic_backend.repository.InvoiceRepository;
import com.dentalclinic.dental_clinic_backend.repository.TreatmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class InvoiceService {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private TreatmentRepository treatmentRepository;

    // Get one invoice by ID
    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with id: " + id));
    }

    // Find the invoice for an appointment (empty if none has been generated yet)
    public Optional<Invoice> findInvoiceByAppointment(Long appointmentId) {
        return invoiceRepository.findByAppointment_AppointmentId(appointmentId);
    }

    // Generate an invoice for an appointment (sums up all treatment costs)
    public Invoice generateInvoice(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));

        List<Treatment> treatments = treatmentRepository.findByAppointment_AppointmentId(appointmentId);

        BigDecimal total = BigDecimal.ZERO;
        for (Treatment treatment : treatments) {
            if (treatment.getCost() != null) {
                total = total.add(treatment.getCost());
            }
        }

        Invoice invoice = new Invoice();
        invoice.setAppointment(appointment);
        invoice.setTotalAmount(total);
        invoice.setPaymentStatus("UNPAID");

        return invoiceRepository.save(invoice);
    }

    // Mark an invoice as paid
    public Invoice payInvoice(Long id, String paymentMethod) {
        Invoice invoice = getInvoiceById(id);
        invoice.setPaymentStatus("PAID");
        invoice.setPaymentMethod(paymentMethod);
        invoice.setPaymentDate(LocalDate.now());
        return invoiceRepository.save(invoice);
    }
}