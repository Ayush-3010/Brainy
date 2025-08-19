import { DocumentIcon } from "../../Icons/DocumentIcon";
import { TweetIcon } from "../../Icons/TweetIcon";
import { VideoIcon } from "../../Icons/VideoIcon";
import { LinkIcon } from "../../Icons/LinkIcon";
import { DeleteIcon } from "../../Icons/DeleteIcon";
import { ShareIcon } from "../../Icons/ShareIcon";
import { BACKEND_URL } from "../../config";


interface CardProps {
    type: "Tweet" | "Video" | "Document" | "Link";
    title: string;
    link?: string
    id?: string
    refreshFunction?: ()=>void
}

const typeStyles = {
    "Tweet": <TweetIcon/>,
    "Video": <VideoIcon />,
    "Document": <DocumentIcon/>,
    "Link": <LinkIcon/>
}

export const Card = (props: CardProps)=>{

    async function onDelete(){
        const response = await fetch(`${BACKEND_URL}/api/v1/delete/${props.id}`,{
            method: "DELETE",
            headers: {
                "Content-type": "application/json",
                token: localStorage.getItem("token") || ""
            }
        })
        const data = await response.json();
        console.log(data);
        {props.refreshFunction?.()}
    }

    return <div>
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 w-72 min-h-48">

            <div className="flex justify-between items-center">
                <div className="flex items-center text-md">
                    <div className="text-gray-500 pr-4">
                        {typeStyles[props.type]}
                    </div>
                    <div className="text-xl font-semibold">
                        {props.title}
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="pr-4 text-gray-500">
                        <a href={props.link} target="_blank">
                            <ShareIcon size="sm"/>
                        </a>
                    </div>
                    <div className="pr-2 text-gray-500">
                        <DeleteIcon Delete={onDelete}/>
                    </div>
                </div>
            </div>

            <div className="pt-4">

                {props.type==="Video" && <iframe className="w-full" width="560" height="315" src={props.link?.replace("watch","embed").replace("?v=","/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}

                {props.type==="Tweet" && <blockquote className="twitter-tweet">
                    <a href={props.link?.replace("x.com","twitter.com")}></a>    
                </blockquote>}

                {props.type==="Document" && <div>
                    {props.link}    
                </div>}

                {props.type==="Link" && <div>
                    <a className="text-blue-600" href={props.link} target="_blank">{props.link}</a>
                </div>}
            </div>
        </div>
    </div>
}