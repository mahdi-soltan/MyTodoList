import { UseLocalStorage } from "./useLocalStorage";

export const useTodo = (List, setList, setSearchString) => {
  const [defultlist, {set,get,remove}] = UseLocalStorage("todos");

  const onAdd = (value) => {
    const empty = value.trim() === "";

    const isExist = List.some(
      (item) => item.mission.toLowerCase() === value.trim().toLowerCase(),
    );

    if (empty) {
      alert("Empty");
      return;
    }

    if (isExist) {
      alert("is Exist");
      return;
    }

    const newList = [
      ...List,
      { id: List.length, mission: value.trim(), status: "noDone" },
    ];

    setList(newList);
    set("todos", newList);
  };

  const onRemove = (id) => {
    const newList = List.filter((item) => item.id !== id).map(
      (item, index) => ({ ...item, id: index }),
    );
    setList(newList);
    set("todos", newList);
  };

  const onDone = (id) => {
    const newList = List.map((item) => {
      return item.id === id ? { ...item, status: "Done" } : item;
    });
    setList(newList);
    set("todos", newList);
  };

  const onAllDone = () => {
    const newList = List.map((item) => ({ ...item, status: "Done" }));
    setList(newList);
    set("todos", newList);
  };

  const onAllRemove = () => {
    const newList = [];
    setList(newList);
    remove("todos");

  };

  const onSearch = (term) => {
    setSearchString(term);
  };

  return {
    onAdd,
    onRemove,
    onDone,
    onAllDone,
    onAllRemove,
    onSearch,
  };
};
