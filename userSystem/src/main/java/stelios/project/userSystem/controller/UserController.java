package stelios.project.userSystem.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import stelios.project.userSystem.dto.PasswordChangeDTO;
import stelios.project.userSystem.dto.UserCreateDTO;
import stelios.project.userSystem.dto.UserResponseDTO;
import stelios.project.userSystem.dto.UserUpdateDTO;
import stelios.project.userSystem.entity.User;
import stelios.project.userSystem.repository.UserRepository;
import stelios.project.userSystem.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;

    public UserController(UserService userService, UserRepository userRepository) {
        this.userService = userService;
        this.userRepository = userRepository;
    }

    @PostMapping
    public UserResponseDTO createUser(
            @ModelAttribute UserCreateDTO dto,
            @RequestParam(value = "photo", required = false) MultipartFile photo) {
        return userService.createUser(dto, photo);
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verify(@RequestParam String token) {
        User user = userRepository.findByVerificationToken(token);

        if (user == null) {
            return ResponseEntity.badRequest().body("Invalid token");
        }

        user.setEnabled(true);
        user.setVerificationToken(null);
        userRepository.save(user);

        return ResponseEntity.ok("Account verified");
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpServletRequest request) {
        // επιστρέφει τον τρέχοντα χρήστη ή 401 αν δεν είναι logged-in
        UserResponseDTO user = userService.getCurrentUserProfile();
        if (user == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(user);
    }


    @PostMapping("/me")
    public UserResponseDTO updateCurrentUserWithPhoto(
            @ModelAttribute UserUpdateDTO dto,
            @RequestParam(value = "photo", required = false) MultipartFile photo) {

        return userService.updateCurrentUser(dto, photo);
    }

    @DeleteMapping("/me")
    public UserResponseDTO deleteCurrentUser() {
        return userService.deleteCurrentUser();
    }

    @PutMapping("/me/password")
    public ResponseEntity<?> changePassword(@RequestBody PasswordChangeDTO dto) {
        userService.changePassword(dto);
        return ResponseEntity.ok().build();
    }
}
