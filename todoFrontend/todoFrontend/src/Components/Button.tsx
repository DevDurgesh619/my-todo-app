import type { ReactElement } from "react";
import { PlusIcon } from "./Icons/PlusIcon";

interface ButtonProps{
    variants:"Add" | "Delete" | "Edit",
    size:"sm"|"md"|"lg",
    text:string,
    startIcon?:ReactElement
    endIcon?:ReactElement
    onClick?:()=>void
}
const varintsStyles={
    "Add":"bg-red-500 text-white",
    "Delete":"bg-gray-500 text-white",
    "Edit":"bg-blue-600 text-white"
}
const sizeStyles = {
    "sm":"px-2 py-1",
    "md":"px-4 py-2",
    "lg":"px-1 py-0.5"
}
const defaultStyles = "rounded-md flex"
export function Button(props:ButtonProps){

    return(
        <button  onClick={props.onClick} className={`${varintsStyles[props.variants]} ${sizeStyles[props.size]} ${defaultStyles}`}>
            <div className="flex justify-center items-center">
                <div className="pr-1">
                    {props.startIcon}
                </div>
                <div className="pl-1 pr-1">
                    {props.text}
                </div>
            </div>

        </button>
    )
}