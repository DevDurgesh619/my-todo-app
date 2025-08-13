import { useRef } from "react";
import { InputBox } from "../Components/InputBox";
import { Button } from "../Components/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "../Components/Input";
import { ButtonMain } from "../Components/ButtonMain";


export function Signin(){
    const usernameRef = useRef<HTMLInputElement>(null);
    const PasswordRef= useRef<HTMLInputElement>(null);
    const navigate2 = useNavigate();
    async function signin(){
        const username= usernameRef.current?.value;
        const password= PasswordRef.current?.value;
        const resposnse = await axios.post("http://localhost:3000/signin",{
                    username,
                    password
            })
            //@ts-ignore
            const jwt = resposnse.data.token;
            localStorage.setItem("token",jwt)
            navigate2("/dashboard")
            //redirect to dashboard
    }
    return(
        <div className="flex justify-center items-center bg-gray-200 h-screen w-screen">
            <div className="bg-white border rounded-xl min-w-48 p-8">
                <Input refrence={usernameRef} placeholdar="Username"/>
                <Input refrence={PasswordRef} placeholdar="Password"/>
                <div className="flex justify-center pt-4">
                    <ButtonMain onClick={signin} variants="primary" text="Signup" size="md"/>
                </div>
            </div>
        </div>
    )
}