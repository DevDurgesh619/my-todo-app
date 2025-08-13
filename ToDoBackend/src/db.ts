import mongoose, { Types } from "mongoose";
import { Schema,model } from "mongoose";
import { Mongo_URL } from "./Config";

async function connectDB() {
  try {
    await mongoose.connect(Mongo_URL, {
      // Options are optional in newer Mongoose versions, but you can include if needed
      //useNewUrlParser: true,
      //useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Exit process on failure
  }
}

export default connectDB;

const UserSchema = new mongoose.Schema({
    username:{type:String,require:true,unique:true},
    password:{type:String,require:true}
})
const ToDoSchema = new mongoose.Schema({
    title: { type: String, require: true },
    status: { type: Boolean, require: true, default: false },
    userId:{type:mongoose.Types.ObjectId,ref:"User",required:true}
});
const UserModel = mongoose.model("User",UserSchema)
const ToDoModel = mongoose.model("ToDo", ToDoSchema);

export  {ToDoModel,UserModel};