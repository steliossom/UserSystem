import { useEffect } from "react";
import FirstTimeDashboard from "../components/FirstTimeDashboard";

function FirstTimeDashboardPage() {

    useEffect(() => {
        document.title = "Dashboard"
    }, []);

    return (
        <div>
            <FirstTimeDashboard />
        </div>
    )

}

export default FirstTimeDashboardPage