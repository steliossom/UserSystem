import { useEffect } from 'react'
import UpdateData from '../components/UpdateData'

function UpdatePage() {

    useEffect(() => {
        document.title = "Update data"
    }, [])

    return (
        <div>
            <UpdateData />
        </div>
    )

}

export default UpdatePage