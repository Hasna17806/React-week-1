// import React, { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");      // For input value
//   const [tasks, setTasks] = useState([]);    // For storing all tasks

//   // Add Task
//   function addTask() {
//     if (task !== "") {
//       setTasks([...tasks, task]);  // Add new task to list
//       setTask("");                 // Clear input
//     }
//   }

//   // Delete Task
//   function deleteTask(index) {
//     const newTasks = tasks.filter((t, i) => i !== index);
//     setTasks(newTasks);
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Todo List</h2>

//       {/* Input + Add Button */}
//       <input
//         type="text"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter a task"
//       />
//       <button onClick={addTask}>Add Task</button>

//       {/* Show Tasks */}
//       <ul>
//         {tasks.map((t, index) => (
//           <li key={index}>
//             {t}
//             <button onClick={() => deleteTask(index)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;
