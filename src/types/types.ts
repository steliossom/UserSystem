export interface UserResponseDTO {
    id: number;
    username: string;
    email: string;
    fullName: string;
    lastLogin: string;
    createdAt: string;
    updatedAt: string;
    photoUrl?: string;
}

export interface RegisterFormData {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    fullName: string;
}

export interface RegisterErrors {
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    fullName?: string;
}

export interface UpdateFormData {
    username: string;
    email: string;
    fullName: string;
}

export interface UpdateErrors {
    username?: string;
    email?: string;
    fullName?: string;
}

export interface UpdatePassword {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;

}

export interface UpdatePasswordErrors {
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;

}