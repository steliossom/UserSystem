import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ChangePassword.module.css';
import type { UpdatePassword, UpdatePasswordErrors } from '../types/types';

function ChangePassword() {
    const [form, setForm] = useState<UpdatePassword>({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
    });

    const [errors, setErrors] = useState<UpdatePasswordErrors>({});
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Χειρισμός αλλαγών στα inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
        setMessage("");
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage("");

        if (form.newPassword !== form.confirmNewPassword) {
            setErrors({ confirmNewPassword: "Passwords do not match" });
            setLoading(false);
            return;
        }

        if (form.newPassword.trim() === "" || form.confirmNewPassword.trim() === "") {
            setErrors({ confirmNewPassword: "Fill in all the fields" });
            setLoading(false);
            return;
        }


        try {
            const response = await fetch("http://localhost:8080/api/users/me/password", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    currentPassword: form.currentPassword,
                    newPassword: form.newPassword,
                    confirmNewPassword: form.confirmNewPassword
                }),
            });

            // Μια μόνο ανάγνωση σώματος
            const text = await response.text();
            let data: any = {};
            try {
                data = text ? JSON.parse(text) : {};
            } catch {
                data = { message: text }; // fallback σε απλό text
            }

            if (!response.ok) {
                if (data.errors) setErrors(data.errors);
                else setMessage(data.message || "Password change failed");
                return;
            }

            setMessage("Password changed successfully!");
            setForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" });

        } catch (error: any) {
            setMessage(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.container}>
                <h2>Change Password</h2>

                <div className={styles.form}>
                    <input
                        name="currentPassword"
                        type="password"
                        placeholder="Current Password"
                        value={form.currentPassword}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.currentPassword && <div className={styles.error}>{errors.currentPassword}</div>}

                    <input
                        name="newPassword"
                        type="password"
                        placeholder="New Password"
                        value={form.newPassword}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.newPassword && <div className={styles.error}>{errors.newPassword}</div>}

                    <input
                        name="confirmNewPassword"
                        type="password"
                        placeholder="Confirm New Password"
                        value={form.confirmNewPassword}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    {errors.confirmNewPassword && <div className={styles.error}>{errors.confirmNewPassword}</div>}

                    {message && <div className={styles.message}>{message}</div>}

                    <button type="submit" className={styles.changePasswordButton} disabled={loading}>
                        {loading ? "Changing..." : "Change Password"}
                    </button>
                </div>

                <button type="button" className={styles.backButton} onClick={() => navigate(-1)}>
                    Back
                </button>
            </div>
        </form>
    );
}

export default ChangePassword