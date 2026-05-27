import { useState } from 'react';
import styles from "./RegisterForm.module.css";
import { useNavigate } from 'react-router-dom';
import PhotoUpload from './PhotoUpload';
import { useAuth } from "../context/AuthContext";
import type { RegisterErrors, RegisterFormData } from '../types/types';

// 🔹 Error mapping (έξω από component)
const errorMap: Record<string, Record<string, string>> = {
    username: {
        username_empty: "Username is required",
        username_invalid: "Username must contain only Latin letters and underscores",
        username_taken: "Username is already taken"
    },
    email: {
        email_empty: "Email is required",
        email_invalid: "Email is invalid",
        email_taken: "Email is already taken"
    },
    password: {
        password_empty: "Password is required",
        password_invalid: "Password must be at least 8 characters"
    },
    confirmPassword: {
        password_mismatch: "Passwords do not match"
    },
    fullName: {
        fullName_empty: "Full name is required",
        fullName_invalid: "Full name is invalid"
    },
};

// 🔹 Map backend errors
const mapErrors = (errors: any): RegisterErrors => {
    const fieldErrors: RegisterErrors = {};

    Object.keys(errorMap).forEach((field) => {
        const errorKey = errors?.[field];
        if (errorKey && errorMap[field][errorKey]) {
            fieldErrors[field as keyof RegisterErrors] = errorMap[field][errorKey];
        }
    });

    return fieldErrors;
};

// 🔹 Build form data
const buildFormData = (form: RegisterFormData, photo: File | null) => {
    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
    });

    if (photo) formData.append("photo", photo);

    return formData;
};

function RegisterForm() {
    const [form, setForm] = useState<RegisterFormData>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        fullName: ""
    });

    const [photo, setPhoto] = useState<File | null>(null);
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();
    const { setUser } = useAuth();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: undefined
        }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPhoto(e.target.files?.[0] || null);
    };

    const handleSuccess = (data: any) => {
        setUser(data);

        setForm({
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            fullName: "",
        });

        setPhoto(null);
        navigate("/first-time");
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setErrors({});


        try {
            const formData = buildFormData(form, photo);

            const response = await fetch("http://localhost:8080/api/users", {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                if (data.errors) {
                    setErrors(mapErrors(data.errors));
                }
                return;
            }

            // 🔥 AUTO LOGIN ΜΕΤΑ ΤΟ REGISTER
            await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: form.username,
                    password: form.password
                })
            });

            // 👉 μετά κάνεις success
            handleSuccess(data);

        } catch (error: any) {
            setMessage(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.container}>

                <div className={styles.formGroup}>
                    <input
                        name="username"
                        type="text"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.username && <div className={styles.error}>{errors.username}</div>}
                </div>

                <div className={styles.formGroup}>
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.email && <div className={styles.error}>{errors.email}</div>}

                </div>

                <div className={styles.formGroup}>
                    <div className={styles.wrapper}>
                        <input
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            className={styles.input}
                        />
                        <button
                            type="button"
                            className={styles.eyeButton}
                            onClick={() => setShowPassword(prev => !prev)}>
                            👁</button>
                        {errors.password && <div className={styles.error}>{errors.password}</div>}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <div className={styles.wrapper}>
                        <input
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            className={styles.input}
                        />

                        <button
                            type="button"
                            className={styles.eyeButton}
                            onClick={() => setShowConfirmPassword(prev => !prev)}>
                            👁</button>

                        {errors.confirmPassword && <div className={styles.error}>{errors.confirmPassword}</div>}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <input
                        name="fullName"
                        type="text"
                        placeholder="Full Name"
                        value={form.fullName}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.fullName && <div className={styles.error}>{errors.fullName}</div>}
                    {message && <div className={styles.error}>{message}</div>}


                </div>

                <div className={styles.formGroup}>
                    <PhotoUpload photo={photo} onChange={handlePhotoChange} />

                    <button
                        type="submit"
                        className={styles.registerButton}
                        disabled={loading}
                    >
                        {loading ? "Signing up..." : "Sign up"}
                    </button>

                </div>
                <button
                    type="button"
                    className={styles.indexButton}
                    onClick={() => navigate("/")}
                >
                    🏠︎
                </button>

            </div>
        </form>
    );
}

export default RegisterForm