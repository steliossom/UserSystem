package stelios.project.userSystem.service;

import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import stelios.project.userSystem.dto.PasswordChangeDTO;
import stelios.project.userSystem.dto.UserCreateDTO;
import stelios.project.userSystem.dto.UserResponseDTO;
import stelios.project.userSystem.dto.UserUpdateDTO;
import stelios.project.userSystem.entity.User;
import stelios.project.userSystem.exception.CustomValidationException;
import stelios.project.userSystem.mapper.UserMapper;
import stelios.project.userSystem.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }

    public User getCurrentUser() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !auth.isAuthenticated()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated");
        }

        Object principal = auth.getPrincipal();

        if (principal == null || principal.equals("anonymousUser")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated");
        }

        if (principal instanceof UserDetails userDetails) {
            return userRepository.findByUsername(userDetails.getUsername())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        }

        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid authentication");
    }

    private boolean isNullOrEmpty(String value) {
        return value == null || value.trim().isEmpty();
    }

    public void validateCreation(User user, UserCreateDTO dto) {
        Map<String, String> errors = new HashMap<>();

        if(isNullOrEmpty(user.getUsername())){
            errors.put("username", "username_empty");
        } else if(!user.getUsername().matches("^[a-z_]+$") || user.getUsername().length() <3 || user.getUsername().length()>20){
            errors.put("username","username_invalid");
        } else if(userRepository.existsByUsername(user.getUsername())){
            errors.put("username", "username_taken");
        }

        if(isNullOrEmpty(user.getEmail())){
            errors.put("email", "email_empty");
        } else if(!user.getEmail().contains("@")){
            errors.put("email", "email_invalid");
        } else if(userRepository.existsByEmail(user.getEmail())){
            errors.put("email", "email_taken");
        }

        if(isNullOrEmpty(user.getPassword())){
            errors.put("password", "password_empty");
        } else if(user.getPassword().length() < 8){
            errors.put("password", "password_invalid");
        }

        if(isNullOrEmpty(user.getFullName())){
            errors.put("fullName", "fullName_empty");
        } else if(!user.getFullName().matches("^[A-Za-z]+(\\s[A-Za-z]+)+$") && !user.getFullName().matches("^\\p{IsGreek}+(\\s\\p{IsGreek}+)+$")){
            errors.put("fullName", "fullName_invalid");
        }

        if(!UserMapper.confirmPassword(dto))
            errors.put("confirmPassword", "password_mismatch");

        if(!errors.isEmpty()){
            throw new CustomValidationException(errors);
        }
    }

    public void validateUpdate(User user, UserUpdateDTO dto) {
        Map<String, String> errors = new HashMap<>();

        // Username
        if(isNullOrEmpty(dto.getUsername())) {
            errors.put("username", "username_empty");
        } else if(!dto.getUsername().matches("^[a-z_]+$") || dto.getUsername().length() <3 || dto.getUsername().length()>20) {
            errors.put("username","username_invalid");
        } else if(userRepository.existsByUsernameAndIdNot(dto.getUsername(), user.getId())) {
            errors.put("username", "username_taken");
        }

        // Email
        if(isNullOrEmpty(dto.getEmail())) {
            errors.put("email", "email_empty");
        } else if(!dto.getEmail().contains("@")) {
            errors.put("email", "email_invalid");
        } else if(userRepository.existsByEmailAndIdNot(dto.getEmail(), user.getId())) {
            errors.put("email", "email_taken");
        }

        // FullName
        if(isNullOrEmpty(dto.getFullName())) {
            errors.put("fullName", "fullName_empty");
        } else if(!dto.getFullName().matches("^[A-Za-z]+(\\s[A-Za-z]+)+$")
                && !dto.getFullName().matches("^\\p{IsGreek}+(\\s\\p{IsGreek}+)+$")) {
            errors.put("fullName", "fullName_invalid");
        }

        if(!errors.isEmpty()) {
            throw new CustomValidationException(errors);
        }
    }

    public UserResponseDTO createUser(UserCreateDTO dto, MultipartFile photo) {
        User user = UserMapper.fromCreateDTO(dto);
        validateCreation(user, dto);

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setEnabled(false);

        String token = UUID.randomUUID().toString();
        user.setVerificationToken(token);

        // photo logic (σωστό 👍)
        if (photo != null && !photo.isEmpty()) {
            try {
                String uploadDir = "uploads/";
                String fileName = UUID.randomUUID() + "_" + photo.getOriginalFilename();
                Path path = Paths.get(uploadDir + fileName);

                Files.createDirectories(path.getParent());
                Files.copy(photo.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

                user.setPhotoUrl(path.toString());
            } catch (IOException e) {
                throw new RuntimeException("Failed to save photo", e);
            }
        }

        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        // 👉 ΕΔΩ στέλνεις email (λείπει από τον κώδικά σου!)
        emailService.sendVerificationEmail(user.getEmail(), token);

        return UserMapper.toDTO(user);
    }

    public UserResponseDTO updateCurrentUser(UserUpdateDTO dto, MultipartFile photo) {
        User user = getCurrentUser();

        validateUpdate(user, dto);

        // Χρήση του mapper για ασφαλές update
        UserMapper.updateEntity(user, dto);


        // Αν υπάρχει φωτογραφία, αποθήκευση
        if (photo != null && !photo.isEmpty()) {
            try {
                String uploadDir = "uploads/";
                String fileName = UUID.randomUUID() + "_" + photo.getOriginalFilename();
                Path path = Paths.get(uploadDir + fileName);

                Files.createDirectories(path.getParent());
                Files.copy(photo.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

                user.setPhotoUrl(path.toString());
            } catch (IOException e) {
                throw new RuntimeException("Failed to save photo", e);
            }
        }

        userRepository.save(user);

        return UserMapper.toDTO(user);
    }

   public UserResponseDTO getCurrentUserProfile() {
        User user = getCurrentUser();
        return UserMapper.toDTO(user);
   }

    public UserResponseDTO deleteCurrentUser() {
        User user = getCurrentUser();
        UserResponseDTO dto = UserMapper.toDTO(user);
        userRepository.delete(user);
        return dto;
    }

    public void updateLastLogin(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
    }

    public void changePassword(PasswordChangeDTO dto) {

        User user = getCurrentUser();

        if (user == null) {
            throw new IllegalStateException("User not authenticated");
        }

        // Έλεγχος current password
        if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Wrong current password");
        }

        if(dto.getNewPassword().isEmpty() || dto.getConfirmNewPassword().isEmpty()){
            throw new IllegalArgumentException("Fill in all fields");
        }

        if(dto.getNewPassword().length() < 8){
            throw new IllegalArgumentException("Invalid password");
        }

        // Έλεγχος confirm password
        if (!dto.getNewPassword().equals(dto.getConfirmNewPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        // Αλλαγή password
        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        userRepository.save(user);
    }
}
