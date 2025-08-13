import express from "express";
import connectDB, { ToDoModel, UserModel } from "./db";
import jwt from "jsonwebtoken"
import { JWT_SECRET } from "./Config";
import { userMiddleware } from "./userMiddleware";
import cors from "cors"
connectDB();
const app = express();
app.use(cors());
app.use(express.json())
app.post("/signup",async (req,res)=>{
    const {username,password} =req.body;
    try{

        await UserModel.create({
            username,
            password
        })
        res.json({
            msg:"you are signed up"
        })
    }
    catch(e){
        console.error("The error is: ",e)
    }
})
app.post("/signin",async (req,res)=>{
    const {username,password}= req.body;
    try{
        //zod validation,Password hashing and bycript library
        const existingUser = await UserModel.findOne({
            username,
            password
        })
        if(existingUser){
            const token = jwt.sign({
                id:existingUser._id
            },JWT_SECRET)
            res.status(201).json({
                token
            })
        }
    }
    catch(e){
        console.error("The ERROR is: ",e)
    }
})
app.post("/create/todo",userMiddleware,async (req,res)=>{
    const {title,status} = req.body;
    try{
        await ToDoModel.create({
            title,
            status,
            //@ts-ignore
            userId:req.userId
        })
        res.status(201).json({
            msg:"todo created"
        })
    }
    catch(e){
        console.error("The ERROR is: ",e)
    }

})
app.get("/get/todos",userMiddleware,async(req,res)=>{
    //@ts-ignore
    const userId = req.userId;
    try{
        const todos = await ToDoModel.find({
            userId:userId,
        }).populate("userId","username")
        res.status(201).json({
            todos
        })
    }
    catch(e){
        console.error("The ERROR is: ",e)
    }
})
app.delete('/delete/todo/:id', userMiddleware, async (req, res) => {
    const todoId = req.params.id; // Extract todoId from URL param
    try {
        const deleted = await ToDoModel.deleteOne({
            _id: todoId,
            //@ts-ignore
            userId: req.userId // From middleware
        });
        if (deleted.deletedCount === 0) {
            return res.status(404).json({ msg: "Todo not found or not owned by you" });
        }
        res.status(200).json({ // Changed to 200 for success on DELETE
            msg: "todo successfully deleted"
        });
    } catch (error) {
        console.error(error); // Log for debugging
        res.status(500).json({ msg: "Server error during deletion" });
    }
});

app.listen(3000);