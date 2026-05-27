import styles from "./LoginForm.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // ✅ πρόσθεσε το

function LoginForm() {
    const [form, setForm] = useState({
        username: "",
        password: ""
    });


    const { setUser } = useAuth(); // πάρτο από context


    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        // καθάρισε error όταν ο χρήστης γράφει
        setError("");
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.username || !form.password) {
            setError("Username and password are required");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.message || "Invalid credentials");
            }

            // 🔹 Εδώ είναι το κλειδί:
            setUser(data); // ενημέρωση context
            localStorage.setItem("user", JSON.stringify(data)); // persist user
            navigate("/dashboard"); // μετά κάνουμε redirect

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.container}>
                <div>
                    <input
                        name="username"
                        type="text"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        className={styles.input}
                    />
                </div>

                <div className={styles.wrapper}>
                    <input
                        name="password"
                        type={showPassword ? "text" : "password"} placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className={styles.input}
                    />
                    <button
                        type="button"
                        className={styles.eyeButton}
                        onClick={() => setShowPassword(prev => !prev)}>
                        👁</button>

                    {error && <div style={{ color: "red" }}>{error}</div>}
                </div>

                <button
                    type="submit"
                    className={styles.loginButton}
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>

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

export default LoginForm