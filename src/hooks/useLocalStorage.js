export const UseLocalStorage = (key) => {
  const set = (key, value) => {
    let data;
    if (typeof value === "object") {
      data=JSON.stringify(value);
    }
    localStorage.setItem(key, data);
  };

  const get = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return localStorage.getItem(key);
    }
  };

  const remove = (key) => {
    localStorage.removeItem(key);
  };

  return [
    get(key),
    {
      set,
      get,
      remove,
    },
  ];
};

// export const useCounter = (val) => {
//   const [count, setCount] = useState(val);

//   const increase = () => {
//     setCount(count + 1);
//   };
//   const decrease = () => {
//     setCount(count - 1);
//   };

//   return [count, increase, decrease];
// };

// export const UseTakmil = (personality) => {
//   const name = personality.name;
//   const family = personality.family;
//   const hello = () => {
//     console.log("hello", name);
//   };
//   return [name, family, hello];
// };

// export const UseFullName = (firstName, family) => {
//   const fullname = firstName + " " + family;
//   const wellcome = () => {
//     return "wellcome " + fullname;
//   };
//   const handelClick = () => {
//     console.log(wellcome());
//   };
//   return [fullname, handelClick];
// };

// export const UseChange = (isviwe) => {
//   const [toggel,setToggel]=useState(isviwe)
//   const change=()=>{
//     setToggel(!toggel);
//   }
//   return[
//     toggel,change
//   ]
//   };
