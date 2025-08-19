interface InputProps {
    placeholder: string;
    ref?: any
    fullwidth?: boolean
    type?: string | "text"
}

export function Input(props: InputProps){
    return <div>
        <input type={props.type} placeholder={props.placeholder} ref={props.ref} className={`px-5 py-3 rounded border mt-4 mr-1 ${props.fullwidth ? "w-full flex justify-center items-center" : ""}`} />
    </div>
}