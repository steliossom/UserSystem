import { useState, useEffect } from 'react';
import styles from './UpdateData.module.css';
import type { UserResponseDTO, UpdateErrors, UpdateFormData } from '../types/types';
import PhotoUpdate from './PhotoUpdate';
import { useNavigate } from 'react-router-dom';

function UpdateData() {
    const [form, setForm] = useState<UpdateFormData>({
        username: "",
        email: "",
        fullName: ""
    });

    const [user, setUser] = useState<UserResponseDTO | null>(null);
    const [loading, setLoading] = useState(false);
    const [photo, setPhoto] = useState<File | null>(null);
    const [errors, setErrors] = useState<UpdateErrors>({});
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const normalizedPhotoUrl = user?.photoUrl
        ? `http://localhost:8080/${user.photoUrl.replaceAll(/\\/g, "/")}`
        : null;

    // Φόρτωση δεδομένων χρήστη
    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            try {
                const response = await fetch("http://localhost:8080/api/users/me", {
                    method: "GET",
                    credentials: "include",
                });

                if (!response.ok) {
                    console.error("HTTP error:", response.status);
                    return;
                }

                const data: UserResponseDTO = await response.json();
                setUser(data);

                // Προ-γεμίσματα της φόρμας
                setForm({
                    username: data.username,
                    email: data.email,
                    fullName: data.fullName,
                });

            } catch (error) {
                console.error("Error fetching user:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Handle changes σε text inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));

        setErrors(prev => ({
            ...prev,
            [name]: undefined,
        }));
    };

    // Handle αλλαγή φωτογραφίας
    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setPhoto(file);
    };

    // Υποβολή φόρμας
    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setErrors({});

        try {
            const formData = new FormData();
            formData.append("username", form.username);
            formData.append("email", form.email);
            formData.append("fullName", form.fullName);

            // Αν υπάρχει φωτογραφία, προσθέτουμε στο FormData
            if (photo) formData.append("photo", photo);

            const response = await fetch("http://localhost:8080/api/users/me", {
                method: "POST", // Χρησιμοποιούμε POST για multipart
                body: formData,
                credentials: "include", // για cookies/session
            });

            const data = await response.json();

            if (!response.ok) {
                if (data.errors) setErrors(data.errors);
                else setMessage("Update failed");
                return;
            }

            setUser(data);
            setMessage("Profile updated successfully!");
            setPhoto(null); // καθαρίζουμε την φωτογραφία μετά το upload
        } catch (error: any) {
            setMessage(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    if (loading && !user) return <div>Loading...</div>;

    return (
        <form onSubmit={handleSubmit}>
            <h2>Update Profile</h2>

            {/* Προβολή φωτογραφίας */}
            <div className={styles.photoContainer}>
                <PhotoUpdate
                    photo={photo}
                    existingPhoto={normalizedPhotoUrl}
                    onChange={handlePhotoChange}
                />
            </div>

            {/* Inputs */}
            <div className={styles.container}>
                <input
                    name="username"
                    type="text"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className={styles.input}
                />
                {errors.username && <div className={styles.error}>{errors.username}</div>}

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className={styles.input}
                />
                {errors.email && <div className={styles.error}>{errors.email}</div>}

                <input
                    name="fullName"
                    type="text"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    className={styles.input}
                />
                {errors.fullName && <div className={styles.error}>{errors.fullName}</div>}

                {message && <div className={styles.message}>{message}</div>}

                <button type="submit" className={styles.updateButton} disabled={loading}>
                    {loading ? "Updating..." : "Update Profile"}
                </button>
                <button
                    className={styles.backButton}
                    onClick={() => navigate(-1)}>Back</button>
            </div>
        </form>
    );
}

export default UpdateData