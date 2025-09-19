// import logo from './logo.svg';
// import './App.css';
// import React, { useState } from 'react';
//----------------------state complex----------------------

// const[user, setUser] = useState({
//     name:"Alice",
//     age:25,
//     address:{
//         city: "NY", country:"US"
//     },
// });

//----------------------useReduce-----------------------

// import React, { useReducer } from "react";

// function reducer(state, action) {
//   switch (action.type) {
//     case "increment":
//       return { count: state.count + 1 };
//     case "decrement":
//       return { count: state.count - 1 };
//     default:
//       return state;
//   }
// }

// export default function Counter() {
//   const [state, dispatch] = useReducer(reducer, { count: 0 });

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Count: {state.count}</h1>
//       <button onClick={() => dispatch({ type: "increment" })}>+1</button>
//       <button onClick={() => dispatch({ type: "decrement" })}>-1</button>
//     </div>
//   );
// }
