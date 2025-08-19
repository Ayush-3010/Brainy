import { useRef } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signin(){

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signin(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const response = await fetch(`${BACKEND_URL}/api/v1/signin`,{
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        })
        const data = await response.json();
        alert(data.msg);
        localStorage.setItem("token",data.token)
        if(data.check) navigate("/dashboard")
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center rounded-md">
        <div className="bg-white rounded-xl border p-8 min-w-48">
            <Input placeholder="Username" ref={usernameRef} type="text" />
            <Input placeholder="Password" ref={passwordRef} type="password" />

            <div className="flex justify-center pt-4">
                <Button variant="primary" text="Sign In" size="md" onClick={signin} fullWidth={true} />
            </div>
            <div className="p-4 cursor-pointer flex justify-center items-center text-lg">
                Don't have an account? 
                <span className="p-2 text-blue-800" onClick={()=>{navigate("/signup")}}>
                    Sign up
                </span>
            </div>
        </div>
    </div>
}