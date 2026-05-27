package stelios.project.userSystem.mapper;

import stelios.project.userSystem.dto.UserCreateDTO;
import stelios.project.userSystem.dto.UserResponseDTO;
import stelios.project.userSystem.dto.UserUpdateDTO;
import stelios.project.userSystem.entity.User;

public class UserMapper {
    public static UserResponseDTO toDTO(User user) {
        if(user == null) return null;
        return new UserResponseDTO(
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                user.getPhotoUrl(),
                user.getCreatedAt(),
                user.getUpdatedAt(),
                user.getLastLogin()
        );
    }

    public static User fromCreateDTO(UserCreateDTO dto) {
        if(dto == null) return null;
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setFullName(dto.getFullName());
        user.setPhotoUrl(dto.getPhotoUrl());

        return user;
    }

    public static boolean confirmPassword(UserCreateDTO dto) {
        return dto.getPassword().equals(dto.getConfirmPassword());
    }

    public static void updateEntity(User user, UserUpdateDTO dto) {
        if(dto.getUsername() != null) user.setUsername(dto.getUsername());
        if(dto.getEmail() != null) user.setEmail(dto.getEmail());
        if(dto.getFullName() != null) user.setFullName(dto.getFullName());
        if(dto.getPhotoUrl() != null) user.setPhotoUrl(dto.getPhotoUrl());
    }
}
