package com.dentalclinic.dental_clinic_backend.controller;

import com.dentalclinic.dental_clinic_backend.entity.DentalProcedure;
import com.dentalclinic.dental_clinic_backend.service.DentalProcedureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/procedures")
public class DentalProcedureController {

    @Autowired
    private DentalProcedureService procedureService;

    // GET /api/procedures - the whole price list
    @GetMapping
    public List<DentalProcedure> getAllProcedures() {
        return procedureService.getAllProcedures();
    }

    // GET /api/procedures/{id} - one procedure
    @GetMapping("/{id}")
    public DentalProcedure getProcedureById(@PathVariable Long id) {
        return procedureService.getProcedureById(id);
    }

    // POST /api/procedures - add a procedure
    @PostMapping
    public DentalProcedure createProcedure(@RequestBody DentalProcedure procedure) {
        return procedureService.createProcedure(procedure);
    }

    // PUT /api/procedures/{id} - update a procedure
    @PutMapping("/{id}")
    public DentalProcedure updateProcedure(@PathVariable Long id, @RequestBody DentalProcedure procedure) {
        return procedureService.updateProcedure(id, procedure);
    }

    // DELETE /api/procedures/{id} - delete a procedure
    @DeleteMapping("/{id}")
    public void deleteProcedure(@PathVariable Long id) {
        procedureService.deleteProcedure(id);
    }
}