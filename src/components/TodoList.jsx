import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, toggleStatus, editTodo } from "../app/todoSlice";
import { Button, Input, Checkbox } from "antd";

const TodoList = () => {
  const { todos, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const filteredTodos = todos.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  const saveEdit = (id) => {
    dispatch(editTodo({ id, text: editText }));
    setEditId(null);
    setEditText("");
  };

  return (
    <div>
      {filteredTodos.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#f1f5f9",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Checkbox
              checked={item.completed}
              onChange={() => dispatch(toggleStatus(item.id))}
            />

            {editId === item.id ? (
              <Input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span
                style={{
                  textDecoration: item.completed ? "line-through" : "none",
                }}
              >
                {item.text}
              </span>
            )}
          </div>

          {item.editedAt && <small>Oxirgi tahrir: {item.editedAt}</small>}

          <div style={{ display: "flex", gap: "10px" }}>
            {editId === item.id ? (
              <Button type="primary" onClick={() => saveEdit(item.id)}>
                Saqlash
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setEditId(item.id);
                  setEditText(item.text);
                }}
              >
                Edit
              </Button>
            )}

            <Button danger onClick={() => dispatch(deleteTodo(item.id))}>
              <i className="fas fa-trash"></i>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
