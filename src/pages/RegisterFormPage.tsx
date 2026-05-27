import { useEffect } from "react";
import { Link } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";

function RegisterFormPage() {

    useEffect(() => {
        document.title = "Sign up";
    }, []);

    return (
        <div>
            <RegisterForm />
            <p>
                Already have an account?
                <Link to="/sign-in">Sign in</Link>
            </p>
        </div>
    )
}

export default RegisterFormPage