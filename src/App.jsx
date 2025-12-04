import React from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "antd";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";

const { Header, Content } = Layout;

const App = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          color: "white",
          fontSize: "22px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Todo List
      </Header>

      <Content style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <TodoForm />
                <FilterButtons />
                <TodoList />
              </>
            }
          />
        </Routes>
      </Content>
    </Layout>
  );
};

export default App;
