package com.Logistics.LogisticsBackend;

import com.Logistics.LogisticsBackend.user.Role;
import com.Logistics.LogisticsBackend.user.User;
import com.Logistics.LogisticsBackend.user.UserRepository;
import com.Logistics.LogisticsBackend.user.UserStatus;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder; // Make sure this import is present

@SpringBootApplication
public class LogisticsBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(LogisticsBackendApplication.class, args);
	}


	@Bean
	public CommandLineRunner commandLineRunner(
			UserRepository userRepository,
			PasswordEncoder passwordEncoder,
			@Value("${admin.user.email}") String adminEmail,
			@Value("${admin.user.firstname}") String adminFirstname,
			@Value("${admin.user.lastname}") String adminLastname,
			@Value("${admin.user.password}") String adminPassword
	) {
		return args -> {
			if (userRepository.findByEmail(adminEmail).isEmpty()) {
				System.out.println("No ADMIN account found. Creating one...");

				var admin = new User(
						adminFirstname,
						adminLastname,
						adminEmail,
						passwordEncoder.encode(adminPassword),
						Role.ADMIN,
						true,
						UserStatus.ACTIVE
				);

				userRepository.save(admin);
				System.out.println("Admin account created successfully with email: " + adminEmail);
			} else {
				System.out.println("Admin account already exists. Skipping creation.");
			}
		};
	}
}