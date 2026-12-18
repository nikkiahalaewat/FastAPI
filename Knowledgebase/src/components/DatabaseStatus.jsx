import { useEffect, useState } from "react";
import api from "../services/api";

function DatabaseStatus() {

    const [message, setMessage] = useState("Checking connection...");

    useEffect(() => {

        api.get("/database/check")
            .then((response) => {
                setMessage(response.data.message);
                console.log("API SUCCESS:", response);
                console.log("API DATA:", response.data);
            })
            .catch((error) => {
                console.error("API Error:", error);
                setMessage("Connection failed !");
            });

    }, []);

    return (
        <div>
            <h2>Backend Connection</h2>
            <p>{message}</p>
        </div>
    );
}

export default DatabaseStatus;