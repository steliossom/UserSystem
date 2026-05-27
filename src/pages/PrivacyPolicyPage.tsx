import { useEffect } from "react"
import PrivacyPolicy from "../components/PrivacyPolicy"

function PrivacyPolicyPage() {

    useEffect(() => {
        document.title = "Privacy Policy"
    }, []);

return (
    <div>
        <PrivacyPolicy />
    </div>
)
}

export default PrivacyPolicyPage