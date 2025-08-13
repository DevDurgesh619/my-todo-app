import { useRef } from "react";
import { InputBox } from "../Components/InputBox";
import { Button } from "../Components/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ButtonMain } from "../Components/ButtonMain";
import { Input } from "../Components/Input";


export function Signup(){
    const usernameRef = useRef<HTMLInputElement>(null);
    const PasswordRef= useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    async function signup(){
        const username= usernameRef.current?.value;
        const password= PasswordRef.current?.value;
        await axios.post("http://localhost:3000/signup",{
                username,
                password
        })
        navigate("/signin")
    }
    return(
        <div className="flex justify-center items-center bg-gray-200 h-screen w-screen">
            <div className="bg-white border rounded-xl min-w-48 p-8">
                <Input refrence={usernameRef} placeholdar="Username"/>
                <Input refrence={PasswordRef} placeholdar="Password"/>
                <div className="flex justify-center pt-4">
                    <ButtonMain onClick={signup} variants="primary" text="Signup" size="md"/>
                </div>
            </div>
        </div>
    )
}