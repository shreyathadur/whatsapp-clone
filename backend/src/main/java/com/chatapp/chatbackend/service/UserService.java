package com.chatapp.chatbackend.service;

import com.chatapp.chatbackend.dto.UserDTO;
import com.chatapp.chatbackend.entity.User;
import com.chatapp.chatbackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Cacheable(value = "userList", key = "#email")
    public List<UserDTO> getAllUsersExcept(String email) {
        return userRepository.findByEmailNot(email).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Cacheable(value = "users", key = "#name + '-' + #email")
    public List<UserDTO> searchUsers(String name, String email) {
        return userRepository.findByNameContainingIgnoreCaseAndEmailNot(name, email).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @CacheEvict(value = { "users", "userList" }, allEntries = true)
    public UserDTO updateProfile(String email, UserDTO userDTO) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (userDTO.getName() != null && !userDTO.getName().isEmpty())
            user.setName(userDTO.getName());
        if (userDTO.getStatus() != null)
            user.setStatus(userDTO.getStatus());
        if (userDTO.getProfileImage() != null)
            user.setProfileImage(userDTO.getProfileImage());

        userRepository.save(user);
        return mapToDTO(user);
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .profileImage(user.getProfileImage())
                .status(user.getStatus())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
