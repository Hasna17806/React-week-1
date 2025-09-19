//-----------Custom Hook → useFetch.js------------------

// import { useState, useEffect } from "react";

// export default function useFetch(url) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(url)
//       .then(res => res.json())
//       .then(data => {
//         setData(data);
//         setLoading(false);
//       });
//   }, [url]);

//   return { data, loading };
// }

//----------------Using in Component → App.js-------------------

// import React from "react";
// import useFetch from "./useFetch";

// export default function App() {
//   const { data, loading } = useFetch("http://localhost:3001/posts");

//   if (loading) return <h2>Loading...</h2>;

//   return (
//     <div>
//       <h1>Posts</h1>
//       <ul>
//         {data.map(post => <li key={post.id}>{post.title}</li>)}
//       </ul>
//     </div>
//   );
// }

