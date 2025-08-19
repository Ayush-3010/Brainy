import type { ReactElement } from "react";

interface ButtonProps {
    variant: "primary" | "secondary" | "tertiary" | "Notes";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    onClick: () => void;
    fullWidth?: boolean
}

const variantStyles = {
    "primary": "bg-purple-600 text-white text-sm",
    "secondary": "bg-purple-300 text-purple-500 text-sm",
    "tertiary": "bg-blue-400 text-white text-sm",
    "Notes": "bg-white-200 flex relative top-10 ml-10 text-2xl font-bold"
}

const sizeStyles = {
    "sm": "py-1 px-2",
    "md": "py-2 px-4",
    "lg": "text-4xl"
}

const defaultStyles = "rounded-2xl flex items-center justify-cente h-11" // margin here

export const Button = (props: ButtonProps) => {
    return <button onClick={props.onClick} className = {`${variantStyles[props.variant]} ${defaultStyles} ${sizeStyles[props.size]} ${props.fullWidth ? "w-full flex justify-center items-center" : ""}`} >
        {props.startIcon ? <div className="pr-2">{props.startIcon}</div> : null} {props.text}
    </button>
}