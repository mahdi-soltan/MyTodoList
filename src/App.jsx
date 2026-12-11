import clsx from "clsx";
import Card from "./components/Card";
import Input from "./components/input";
import ToDoList from "./components/ToDoList";
import { useState } from "react";
import BtnBoxList from "./components/btnBoxList";
import { useTodo } from "./hooks/useTodo";
import { UseLocalStorage } from "./hooks/useLocalStorage";

const App = () => {
  const [defaultList] = UseLocalStorage("todos");
  const [List, setList] = useState(defaultList || []);
  const [searchString, setSearchString] = useState("");
  const { onAdd, onRemove, onSearch, onDone, onAllDone, onAllRemove } = useTodo(
    List,
    setList,
    setSearchString,
  );
  // console.log(List)

  return (
    <div className={clsx("container")}>
      <Card>
        <h1>To Do List</h1>
        <Input
          placeholder1={"Enter your task..."}
          placeholder2={"Serch..."}
          onAdd={onAdd}
          onSearch={onSearch}
        />
        <BtnBoxList onAllDone={onAllDone} onAllRemove={onAllRemove} />
        <ToDoList
          todoist={List}
          onDone={onDone}
          onRemove={onRemove}
          searchTerm={searchString}
        />
      </Card>
    </div>
  );
};

export default App;
