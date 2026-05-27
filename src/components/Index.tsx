import styles from "./Index.module.css";
import { useNavigate } from "react-router-dom";

function Index() {
    const navigate = useNavigate();

    return (
        <div>
            <p>Welcome!!!</p>
            <button
                onClick={() => navigate("sign-in")}
                className={styles.loginButton}>
                Sign in
            </button>
        </div>
    )


}

export default Index