import React, { useState } from "react";
import { Input, Button } from "antd";
import { useDispatch } from "react-redux";
import { addTodo } from "../app/todoSlice";

const TodoForm = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const addHandler = () => {
    if (!text.trim()) return;

    dispatch(
      addTodo({
        id: Date.now(),
        text,
        completed: false,
        editedAt: null,
      })
    );

    setText("");
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <Input
        placeholder="Todo yoz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="primary" onClick={addHandler}>
        Qo‘shish
      </Button>
    </div>
  );
};

export default TodoForm;
