import { useRef, useState } from "react";
import { useContent } from "../hokks/useContent";
import { InputBox } from "../Components/InputBox";
import { Button } from "../Components/Button";
import { PlusIcon } from "../Components/Icons/PlusIcon";
import { Todos } from "../Components/todo";
import   axios from "axios";

function Dashboard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { todos, setTodos,Refresh } = useContent(); 
async function AddTodo() {
  const title = inputRef.current?.value?.trim();
  if (!title) return;
   console.log("Sending new todo:", { title, status: false });
  const status = false;
  await axios.post(
    "http://localhost:3000/create/todo",
    { title, status },
    { headers: { authorization: localStorage.getItem("token") } }
  );

  
   await Refresh();
  if (inputRef.current) inputRef.current.value = "";
}



  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((t) =>
        t._id === id ? { ...t, status: !t.status } : t
      )
    );
  }
  async function Delete(id:string){
      try{
         const res =await axios.delete(`http://localhost:3000/delete/todo/${id}`,{
          headers:{
            "authorization":localStorage.getItem("token")
          }
        })
        setTodos((prev)=> prev.filter((t)=> t._id!==id))
        
      }
      catch(e){
        console.error("This ERROR: ",e)
      }

  }
  
  return (
    <div>
      <div className="flex justify-center items-center gap-2 p-8">
        <InputBox ref={inputRef} />
        <Button
          size="sm"
          variants="Add"
          text="Add Todo"
          startIcon={<PlusIcon size="md" />}
          onClick={() => {
            console.log("Button clicked");
             AddTodo();
          }}

        />
      </div>

      <div className="flex justify-center items-center">
        <div className="bg-sky-100 min-h-20 w-96 rounded-md shadow-sm p-4 overflow-y-auto">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <div
                key={todo._id}
                className="bg-white rounded-md flex justify-between items-center p-2 mb-2 shadow-sm"
              >
                <Todos
                  title={todo.title}
                  status={todo.status}
                  onToggle={() => handleToggle(todo._id)}
                />
                <Button  variants="Delete" size="lg" text="Delete"  onClick={()=>{Delete(todo._id)}}/>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No todos found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

