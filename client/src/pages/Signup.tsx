import { useRef } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signup(){

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const response = await fetch(`${BACKEND_URL}/api/v1/signup`,{
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        const data = await response.json();
        alert(data.msg);
        if(data.check) navigate("/signin");
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center rounded-md">
        <div className="bg-white rounded-xl border p-8 min-w-48">
            <Input placeholder="Username" ref={usernameRef} type="text"/>
            <Input placeholder="Password" ref={passwordRef} type="password" />

            <div className="flex justify-center pt-4">
                <Button variant="primary" text="Sign Up" size="md" onClick={signup} fullWidth={true} />
            </div>
            <div className="p-4 cursor-pointer flex justify-center items-center text-lg">
                Already have an account? 
                <span className="p-2 text-blue-800" onClick={()=>{navigate("/signin")}}>
                    Sign in
                </span>
            </div>
        </div>
    </div>
}