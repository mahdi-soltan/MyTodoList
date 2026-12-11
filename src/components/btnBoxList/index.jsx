import React from "react";

const BtnBoxList = ({onAllDone,onAllRemove}) => {
  return (
    <div className="btnBoxList">
      <button className="allDoneBtn" onClick={onAllDone}>
        All Done!
      </button>
      <button className="allRemove" onClick={onAllRemove}>
        All Remove!
      </button>
    </div>
  );
};

export default BtnBoxList;
