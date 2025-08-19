import { useRef, useState } from "react";
import { CrossIcon } from "../../Icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./Input";
import { BACKEND_URL } from "../../config";



interface CreateContentModelProps {
    open: boolean,
    onClose: ()=>void,
    refreshFunction: ()=>void;
}

const ContentType = {
    Tweet: "Tweet",
    Video: "Video",
    Document: "Document",
    Link: "Link"   
}

export function CreateContentModel(props: CreateContentModelProps){

    const [type,setType] = useState(ContentType.Tweet);

    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);

    async function addContent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;
        const response = await fetch(`${BACKEND_URL}/api/v1/content`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                token: localStorage.getItem("token") || ""
            },
            body: JSON.stringify({
                title,
                link,
                type
            })
        })
        const data = await response.json();
        alert(data.msg);
        {props.refreshFunction()}
    }

    return <div>
        {props.open && <div className="w-screen h-screen bg-gray-500 bg-opacity-50 z-100 fixed top-0 left-0 flex justify-center items-center">
            <div className="flex justify-center flex-col">
                <span className="bg-white p-4 rounded shadow-lg">
                    <div className="flex justify-end cursor-pointer" onClick={props.onClose}>
                        <CrossIcon/>
                    </div>
                    <div>
                        <Input ref={titleRef} placeholder="Title" fullwidth={true} type="text" />
                        <Input ref={linkRef} placeholder="Link/Note" fullwidth={true} type="text" />
                    </div>
                    <div className="p-4">
                        <h1 className="text-2xl font-semibold flex relative ">Type</h1>
                        <div className="flex p-4 gap-4 justify-center items-center">
                            <Button text="Tweet" size="md" variant={type===ContentType.Tweet ? "tertiary" : "secondary"} onClick={()=>{
                                setType(ContentType.Tweet)
                            }}/>
                            <Button text="Video" size="md" variant={type===ContentType.Video ? "tertiary" : "secondary"} onClick={()=>{
                                setType(ContentType.Video)
                            }}/>
                            <Button text="Document" size="md" variant={type===ContentType.Document ? "tertiary" : "secondary"} onClick={()=>{
                                setType(ContentType.Document)
                            }}/>
                            <Button text="Link" size="md" variant={type===ContentType.Link ? "tertiary" : "secondary"} onClick={()=>{
                                setType(ContentType.Link)
                            }}/>
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <Button variant="primary" size="md" onClick={addContent} text="Submit" fullWidth={true}/>
                    </div>
                </span>
            </div>
        </div>}
    </div>
}
