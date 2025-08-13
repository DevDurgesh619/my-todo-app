import { useEffect, useState } from "react";
import axios from "axios";

type Todo = {
  _id: string;
  title: string;
  status: boolean;
};

export function useContent() {
    const [todos, setTodos] = useState<Todo[]>([]);

    async function Refresh() {
        try {
            const response = await axios.get("http://localhost:3000/get/todos", {
                headers: { authorization: localStorage.getItem("token") }
            });
            //@ts-ignore
            setTodos(response.data.todos || []);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        Refresh();
        const interval = setInterval(Refresh, 10 * 1000);
        return () => clearInterval(interval);
    }, []);

    // ✅ Now returning Refresh too
    return { todos, setTodos, Refresh };
}

