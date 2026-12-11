import ToDoItem from "../ToDoItem";

const ToDoList = ({ todoist, onDone, onRemove, searchTerm }) => {
  return (
    <div className="list">
      {todoist.length ? (
        todoist
          .filter((item) => item.mission.includes(searchTerm))
          .map((item) => {
            return (
              <ToDoItem
                key={item.id}
                todo={item}
                onDone={onDone}
                onRemove={onRemove}
              />
            );
          })
      ) : (
        <div className="noitem">!هنوز تسکی ثبت نکردی</div>
      )}
    </div>
  );
};

export default ToDoList;
