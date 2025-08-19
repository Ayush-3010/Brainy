import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";



export function useContent(){
    const [contents,setContents] = useState([]);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useEffect(()=>{
        const fetchdata = async ()=>{
            const response = await fetch(`${BACKEND_URL}/api/v1/content`,{
                method: "GET",
                headers: {
                    "Content-type": "application/json",
                    token: localStorage.getItem("token") || ""
                }
            })
            const data = await response.json();
            setContents(data);
        }
        fetchdata();
    },[refreshTrigger])

    const refresh = () => setRefreshTrigger((prev)=>prev+1);

    return {contents , refresh}
}