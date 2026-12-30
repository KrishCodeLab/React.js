
import { useState } from "react";
import AddToDo from "./components/AddToDo";
import AddToDoItem from "./components/AddToDoItem";
import AppName from "./components/AppName";

function App() {
  const [todoList, setTodoList] = useState([]);

  const handleAddTodo = (task, date) => {
    const newTodo = {
      itemName: task,
      date: date
    };

    setTodoList([...todoList, newTodo]);
  };

  return (
    <>
      <AppName />

      <AddToDo onAdd={handleAddTodo} />

      {todoList.map((todo, index) => (
        <AddToDoItem
          key={index}
          itemName={todo.itemName}
          date={todo.date}
        />
      ))}
    </>
  );
}

export default App;
