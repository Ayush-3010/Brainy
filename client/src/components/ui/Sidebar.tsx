import { useState } from "react";
import { Logo } from "../../Icons/Logo";
import { SidebarItem } from "./SidebarItem";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
    data: any[]
    onClick?: ()=>void
}

export function Sidebar(props: SidebarProps){

    const navigate = useNavigate();

    function logout(){
        localStorage.removeItem("token");
        navigate("/signup");
    }

    const [selectedType, setSelectedType] = useState<string | null>(null)

    function handleSidebarClick(type: string | null){
        {props.onClick?.()}
        setSelectedType(type)
    }

    const filteredData = selectedType ? props.data.filter(content => content.type === selectedType) : props.data
    console.log(filteredData)

    return <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-4">
        <div className="flex text-4xl items-center gap-4 pt-4">
            <Logo/>
            Brainy
        </div>
        <div className="pt-4 cursor-pointer">
            <SidebarItem text="Tweet" show={()=>{handleSidebarClick("Tweet")}} />
            <SidebarItem text="Video" show={()=>{handleSidebarClick("Video")}} />
            <SidebarItem text="Document" show={()=>{handleSidebarClick("Document")}} />
            <SidebarItem text="Link" show={()=>{handleSidebarClick("Link")}} />
        </div>
        <div>
            <Button variant="primary" size="md" text="Logout" onClick={logout} />
        </div>
    </div>
}