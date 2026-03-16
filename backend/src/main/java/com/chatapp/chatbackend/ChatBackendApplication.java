package com.chatapp.chatbackend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;

import javax.sql.DataSource;
import java.sql.Connection;

@SpringBootApplication
@EnableCaching
public class ChatBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ChatBackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner testDatabaseConnection(DataSource dataSource) {
		return args -> {
			try (Connection connection = dataSource.getConnection()) {
				System.out.println("====================================================");
				System.out.println("DATABASE CONNECTION SUCCESSFUL!");
				System.out.println("Connected to: " + connection.getMetaData().getURL());
				System.out.println("Database User: " + connection.getMetaData().getUserName());
				System.out.println("====================================================");
			} catch (Exception e) {
				System.err.println("====================================================");
				System.err.println("DATABASE CONNECTION FAILED!");
				System.err.println("Error: " + e.getMessage());
				System.err.println("====================================================");
			}
		};
	}
}
