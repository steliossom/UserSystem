import { useEffect } from "react";
import Index from "../components/Index";

function IndexPage() {

    useEffect(() => {
        document.title = "Index"
    }, []);
 

    return (
        <div>
            <Index />
        </div>        
    )

}

export default IndexPage