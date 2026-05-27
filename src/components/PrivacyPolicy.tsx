import { useNavigate } from "react-router-dom"
import styles from './PrivacyPolicy.module.css'

function PrivacyPolicy() {

    const navigate = useNavigate();

    return (
        <div>
            <h2>Privacy Policy</h2>
            <button
                className={styles.backButton}
                onClick={() => navigate(-1)}>Back</button>
        </div>
    )

}

export default PrivacyPolicy