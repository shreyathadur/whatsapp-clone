package com.chatapp.chatbackend.controller;

import com.chatapp.chatbackend.dto.UserDTO;
import com.chatapp.chatbackend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers(Authentication authentication) {
        return ResponseEntity.ok(userService.getAllUsersExcept(authentication.getName()));
    }

    @GetMapping("/search")
    public ResponseEntity<List<UserDTO>> searchUsers(@RequestParam String query, Authentication authentication) {
        return ResponseEntity.ok(userService.searchUsers(query, authentication.getName()));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserDTO> updateProfile(@RequestBody UserDTO userDTO, Authentication authentication) {
        return ResponseEntity.ok(userService.updateProfile(authentication.getName(), userDTO));
    }
}
