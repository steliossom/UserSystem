import styles from "./FirstTimeDashboard.module.css";
import { useNavigate } from "react-router-dom";

function FirstTimeDashboard() {
    const navigate = useNavigate();

    const handleConsent = () => {
        localStorage.setItem("cookieConsent", "true");

        // 👉 μετά πας στο κανονικό dashboard
        navigate("/dashboard");
    };

    return (
        <div className={styles.container}>
            <h2>Καλώς ήρθες!</h2>
            <p>
                Για να ενεργοποιηθεί το προφίλ σου, πρέπει να αποδεχτείς τα cookies.
            </p>

            <button onClick={handleConsent}>
                Συμφωνώ
            </button>
        </div>
    );
}

export default FirstTimeDashboard