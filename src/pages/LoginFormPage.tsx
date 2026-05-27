import { useEffect } from "react";
import LoginForm from "../components/LoginForm";
import { Link } from "react-router-dom";

function LoginFormPage() {

    useEffect(() => {
        document.title = "Sign in";
    }, []);

    return (
        <div>
            <LoginForm />
            <p>
                Don't you have an account?
                <Link to="/sign-up">Sign up</Link>
            </p>
        </div>
    )

}

export default LoginFormPage