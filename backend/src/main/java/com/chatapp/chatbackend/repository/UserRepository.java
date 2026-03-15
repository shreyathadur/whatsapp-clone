package com.chatapp.chatbackend.repository;

import com.chatapp.chatbackend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByEmailNot(String email);
    List<User> findByNameContainingIgnoreCaseAndEmailNot(String name, String email);
}
