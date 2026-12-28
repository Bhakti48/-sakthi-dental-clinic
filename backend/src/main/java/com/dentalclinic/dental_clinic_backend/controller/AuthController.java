package com.dentalclinic.dental_clinic_backend.controller;

import com.dentalclinic.dental_clinic_backend.entity.User;
import com.dentalclinic.dental_clinic_backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    // POST /api/auth/register - create a new login account
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return authService.register(user);
    }

    // POST /api/auth/login?username=...&password=... - log in
    @PostMapping("/login")
    public User login(@RequestParam String username, @RequestParam String password) {
        return authService.login(username, password);
    }
}

