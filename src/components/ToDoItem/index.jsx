import clsx from "clsx"

const ToDoItem = ({todo,onRemove,onDone}) => {
  return (
    <div className={clsx("todoitem", {"doneitem":todo.status ==="Done"})}>
      <div className={clsx("itemBox",{"task":todo.status==="Done"})}>{todo.mission}</div>
      <div className="btnBox">
        <button className={clsx("btn", "doneBtn",{"isdonebtn":todo.status==="Done"} )} onClick={()=>{onDone(todo.id)}}>done</button>
        <button className={clsx("btn", "removeBtn" )}  onClick={()=>{onRemove(todo.id)}}>remove</button>
      </div>
    </div>
  )
}

export default ToDoItem