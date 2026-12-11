import React, { useState } from "react";

const Input = ({ onAdd, onSearch, placeholder1,placeholder2 }) => {
  const [value, setValue] = useState("");
  const [searchVlue, setSearchValue] = useState("");

  const handleOnclick = () => {
    onAdd(value);
    setValue("");
  };
  const handleOnKey = (e) => {
    if (e.key === "Enter") {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <div className="inputContainer">
      <label htmlFor="add"> Add :</label>
      <input
        id="add"
        type="text"
        value={value}
        placeholder={placeholder1}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        onKeyDown={(e) => handleOnKey(e)}
      />
      <button className="btn" onClick={() => handleOnclick()}>
        Add
      </button>
      <label htmlFor="serch"> Search Box:</label>
      <input
        id="serch"
        type="text"
        value={searchVlue}
        placeholder={placeholder2}
        onChange={(e) => {
          setSearchValue(e.target.value);
          onSearch(e.target.value);
        }}
      />
    </div>
  );
};

export default Input;
