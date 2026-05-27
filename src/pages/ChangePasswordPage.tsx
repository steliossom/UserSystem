import { useEffect } from "react"
import ChangePassword from "../components/ChangePassword"

function ChangePasswordPage() {
    useEffect(() => {
        document.title = "Change Password"
    }, [])

    return (
        <div>
            <ChangePassword />
        </div>
    )

}

export default ChangePasswordPage