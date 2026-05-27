import styles from './Settings.module.css'
import { useNavigate } from 'react-router-dom'

function Settings() {


    const navigate = useNavigate();

    return (
        <div>
            <h2>Settings</h2>
            <button
                className={styles.updateButton}
                onClick={() => navigate("/update")}>Update data</button>
            <button
            className={styles.changePasswordButton}
            onClick={() => navigate("/change-password")}>Change Password</button>
            <button
            className={styles.privacyPolicyButton}
            onClick={() => navigate("/privacy-policy")}>Privacy Policy</button>
            <button
                className={styles.backButton}
                onClick={() => navigate(-1)}>Back</button>
        </div>


    )

}

export default Settings