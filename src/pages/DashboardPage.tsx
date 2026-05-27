import { useEffect } from "react";
import Dashboard from "../components/Dashboard";

function DashboardPage() {

    useEffect(() => {
        document.title = "Dashboard"
    }, []);


    return (
        <div>
            <Dashboard />
        </div>
    )

}

export default DashboardPage