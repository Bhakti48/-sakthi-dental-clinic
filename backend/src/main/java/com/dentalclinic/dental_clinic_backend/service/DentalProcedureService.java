package com.dentalclinic.dental_clinic_backend.service;

import com.dentalclinic.dental_clinic_backend.entity.DentalProcedure;
import com.dentalclinic.dental_clinic_backend.repository.DentalProcedureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DentalProcedureService {

    @Autowired
    private DentalProcedureRepository procedureRepository;

    // Get the whole price list
    public List<DentalProcedure> getAllProcedures() {
        return procedureRepository.findAll();
    }

    // Get one procedure by ID
    public DentalProcedure getProcedureById(Long id) {
        return procedureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Procedure not found with id: " + id));
    }

    // Add a new procedure
    public DentalProcedure createProcedure(DentalProcedure procedure) {
        return procedureRepository.save(procedure);
    }

    // Update an existing procedure (for example, a price change)
    public DentalProcedure updateProcedure(Long id, DentalProcedure updated) {
        DentalProcedure existing = getProcedureById(id);

        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setCost(updated.getCost());
        existing.setSpecialist(updated.getSpecialist());
        existing.setImageFile(updated.getImageFile());

        return procedureRepository.save(existing);
    }

    // Delete a procedure
    public void deleteProcedure(Long id) {
        DentalProcedure procedure = getProcedureById(id);
        procedureRepository.delete(procedure);
    }
}