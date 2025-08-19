import { DocumentIcon } from "../../Icons/DocumentIcon";
import { LinkIcon } from "../../Icons/LinkIcon";
import { TweetIcon } from "../../Icons/TweetIcon";
import { VideoIcon } from "../../Icons/VideoIcon";

interface SidebarItemProp {
    text: string,
    show?: ()=>void
}

const text = {
    "Tweet": <TweetIcon/>,
    "Video": <VideoIcon/>,
    "Document": <DocumentIcon/>,
    "Link": <LinkIcon/>
}

export function SidebarItem(props: SidebarItemProp){
    return <div onClick={props.show} className="flex items-center text-gray-700 hover:bg-slate-100 transition-all">
        <div className="p-4 ml-3">
            {text[props.text]}
        </div>
        <div className="p-4 text-xl">
            {props.text}
        </div>
    </div>
}