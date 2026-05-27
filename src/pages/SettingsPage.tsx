import { useEffect } from "react"
import Settings from "../components/Settings"

function SettingsPage() {

    useEffect(() => {
        document.title = "Settings"
    }, [])

    return (
        <div>
            <Settings />
        </div>
    )

}

export default SettingsPage