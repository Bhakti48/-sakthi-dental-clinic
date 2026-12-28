package com.dentalclinic.dental_clinic_backend.repository;

import com.dentalclinic.dental_clinic_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find a user by username (needed for login)
    Optional<User> findByUsername(String username);
}