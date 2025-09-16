import React from "react";
import Appname from "./components/Appname";
import AppTodo from "./components/AddTodo";
import Todo1 from "./components/Todo1";
import Todo2 from "./components/Todo2";
import "./App.css";

function App() {
  return (
    <center class="todo-container">
      <Appname />
      <AppTodo />
      <div class="items-container">
        <Todo1 />
        <Todo2 />
      </div>
    </center>
  );
}

export default App;
