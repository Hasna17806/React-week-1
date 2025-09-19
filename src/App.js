// import logo from './logo.svg';
// import './App.css';
// import React from 'react';
// function Profile(){
//   return(
//   <img
//   src="https://cdn.britannica.com/56/148856-004-2F59E2D9/APJ-2008.jpg"
//   alt="APJ Abdul Kalam"
//   />
//   );
// }

  
// export default function Gallery(){
//   return(

//     <section>
//       <h1>Missile Man of India</h1>
//       <Profile/>
//       <Profile/>
//       <Profile/>

      
//     </section>
//   );
// }

//--------------useState----------------

// export default function App() {
// const [count, setCount] = useState(0);

// function handleClick(){
//   setCount(count + 1);
// }
// return(
//   <button onClick= {handleClick}>
//     You press me {count} times
//   </button>
// );
// }

//--------------conditional randering-----------------------
//-----------ternary operator-----------

// function App(){
//   const isLoggedIn = true;

// return(
//   <div>
//     {isLoggedIn ? <h1>Welcome!</h1> : <h1>Please Login</h1>}
//   </div>
// );
// }
// export default App

//-----------------if else------------------------------

// function App(){
//   const age =18;
//   let message;

//    if(age >= 18) {
//     message = "You are an adult";
//    } else {
//     message ="You are a minur";
//    }

//    return <h1>{message}</h1>;

// }
// export default App;

//-----------------------logical &&----------------------------

// function App() {
//   const showMessage = true;

//   return (
//     <div>
//       {showMessage && <h1>Hello, this shows only if true</h1>}
//     </div>
//   );
// }

// export default App;

//---------------Event Handling----------------

// function App() {
//   function handleClick(){
//     alert("Button clicked");
//   }
//   return <button onClick={handleClick}>Click</button>
// }
// export default App

//-------------------onChange--------------------------------
// import { useState } from 'react';
// function App(){
//   const [text, setText] =useState(0);

//   function handleClick(event){
//     setText(event.target.value)
  
//   }
//   return (
//     <div>
//    <input type="text" onChange={handleClick} />
//    <p>you typed{text}</p>
//    </div>
//   )
// }

//-----------------eg2-----------------
// function App(){
//   function handleChange(event){
//     console.log(event.target.value)
//   }
//   return(
//     <div>
//       <input type='text' onChange={handleChange}/>
//       <p>{text}</p>
//     </div>
//   )
// }
// export default App;


//---------------usestate--------------------
// function App(){
//   const[count, setCount] =useState(0);

//   return(
//     <div>
//       <p>{count}</p>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//       <button onClick={()=> setCount(count - 1)}>Decrease</button>

//     </div>
//   );
// }
// export default App;

//-----------useRef----------------

// import React, { useRef } from "react";

// function App(){
//   const inputRef = useRef(null);
//   const FocusInput = ()=> {
//     inputRef.current.focus();
//   };
  
//   return(
//     <div>
//     <input ref={inputRef} type='text' />
//     <button onClick={FocusInput}>Focus Input</button>
//   </div>
//   )
// }

// export default App;

// function Greeting(){
//   return <h1>Hello, I am  react component </h1>
// }
// function App (){
//   return <greeting/>
  
// }
// export default Greeting

//---------------------2️⃣ onChange-------------------------

// function App() {
//   function handleChange(event) {
//     console.log("Input value:", event.target.value);
//   }
//   return <input type="text" onChange={handleChange} />;
// }

// export default App;

//------------------------Valid formation-------------------------

// import { useState } from "react";
// function App(){
//   const[email, setEmail]=useState("");
//   const[error, setError]=useState("");
  
//   function handleSubmit(e) {
//     e.preventDefault();
    
//     if(!email.includes("@")){
//       setError("Please enter a valid email!");
//     } else {
//       setError("");
//       alert("Form submitted successfully!")
//     }
//   }
  
//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//       type="text"
//       placeholder="Enter Email"
//       value={email}
//       onChange={(e) => setEmail(e.target.value)}
//       />
//       <button type ="submit">Submit</button>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </form>
//     );
// }
// export default App

// import React, { useReducer} from 'react';
// function reducer (state, action){
// switch(action.type) {
//     case "INCREMENT":
//         return {count : state.count + 1}
//     case "DECREMENT":
//         return{count: state.count -1}
//     default:
//     return state;
// }
// }
// function Counter(){
//   const [state, dispatch] = useReducer(reduce, {count: 0});
  
//   return(
//     <div>
//       <P>Count: {state.count}</P>
//       <button onClick={() => dispatch ({type:"INCREMENT"})} >+</button>
//       <button onClick={() => dispatch ({type:"DECREMENT"})} >+</button>

//     </div>
//     );
// }
// export default Counter;

