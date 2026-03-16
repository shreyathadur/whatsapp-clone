package com.chatapp.chatbackend.repository;

import com.chatapp.chatbackend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    @Cacheable(value = "users", key = "#email")
    Optional<User> findByEmail(String email);

    @Cacheable(value = "userList", key = "#email")
    List<User> findByEmailNot(String email);

    @Cacheable(value = "users", key = "#name + '-' + #email")
    List<User> findByNameContainingIgnoreCaseAndEmailNot(String name, String email);
}
