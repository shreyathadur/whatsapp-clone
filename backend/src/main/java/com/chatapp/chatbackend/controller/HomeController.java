package com.chatapp.chatbackend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public Map<String, String> home() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "WhatsApp Clone Backend is running successfully!");
        return response;
    }

    @GetMapping("/health")
    public String health() {
        return "Backend is healthy";
    }
}
