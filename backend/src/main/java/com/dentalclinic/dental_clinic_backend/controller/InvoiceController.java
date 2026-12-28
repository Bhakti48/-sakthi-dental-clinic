package com.dentalclinic.dental_clinic_backend.controller;

import com.dentalclinic.dental_clinic_backend.entity.Invoice;
import com.dentalclinic.dental_clinic_backend.service.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class InvoiceController {

    @Autowired
    private InvoiceService invoiceService;

    // GET /api/invoices/{id} - get one invoice
    @GetMapping("/invoices/{id}")
    public Invoice getInvoiceById(@PathVariable Long id) {
        return invoiceService.getInvoiceById(id);
    }

    // GET /api/appointments/{appointmentId}/invoice - get the invoice for an appointment (404 if none yet)
    @GetMapping("/appointments/{appointmentId}/invoice")
    public ResponseEntity<Invoice> getInvoiceByAppointment(@PathVariable Long appointmentId) {
        return invoiceService.findInvoiceByAppointment(appointmentId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/appointments/{appointmentId}/invoice - generate an invoice for an appointment
    @PostMapping("/appointments/{appointmentId}/invoice")
    public Invoice generateInvoice(@PathVariable Long appointmentId) {
        return invoiceService.generateInvoice(appointmentId);
    }

    // PUT /api/invoices/{id}/pay?paymentMethod=CASH - mark an invoice as paid
    @PutMapping("/invoices/{id}/pay")
    public Invoice payInvoice(@PathVariable Long id, @RequestParam String paymentMethod) {
        return invoiceService.payInvoice(id, paymentMethod);
    }
}