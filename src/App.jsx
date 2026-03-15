import { useEffect, useState } from "react";
// import reactLogo from "./assets/react.svg";
// import "./App.css";

// function App() {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   var url = "https://jsonplaceholder.typicode.com/users1";
//   // useEffect(()=>{
//   //  var fetchdata = fetch(url);
//   // var res = fetchdata.then((response) => {
//   //   return response.json();
//   // }).then((data) => {
//   //   setData(data);

//   // })
//   // },[])
//   useEffect(() => {
//     async function fetchdata() {
//       try {
//         var res = await fetch(url);
//         console.log(res);
//         if (!res.ok) {
//           throw new Error("Error Networking!");
//         }
//         var data = await res.json();
//         console.log(data);
//         setData(data);
//       } catch (err) {
//         console.log("No excusesl");
//         setError(err.message);
//       } finally {
//         setTimeout(() => {
//           setLoading(false);
//         }, 1000);
//       }
//     }
//     fetchdata();
//   }, []);
//   return (
//     <>
//       {loading ? (
//         <p>Loading...</p>
//       ) : error === null ? (
//         data.map((item) => {
//           return (
//             <div key={item.id}>
//               <p>{item.name}</p>
//               <p>{item.email}</p>
//             </div>
//           );
//         })
//       ) : (
//         <p>Error Networking</p>
//       )}
//     </>
//   );
// }

// export default App;

//Bai 3
// function App() {
//   const [userId, setUserId] = useState("");
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");
//   useEffect(() => {
//     if (userId <= 1 || userId > 10) {
//       setError("User not found");
//       setUser(null);
//       return;
//     }
//     fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);
//         setError("");
//       })
//       .catch(() => {
//         setError("Error fetching dât");
//         setUser(null);
//       });
//   }, [userId]);
//   return (
//     <div>
//       <h2>Fetch User by Id</h2>

//       <input
//         type="number"
//         placeholder="Enter user ID"
//         value={userId}
//         onChange={(e) => setUserId(e.target.value)}
//       />
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {user && (
//         <div>
//           <h3>{user.name}</h3>
//           <h3>{user.phone}</h3>
//           <h3>{user.website}</h3>
//         </div>
//       )}
//     </div>
//   );
// }
// export default App;

//Bai 4
// function App() {
//   const [posts, setPosts] = useState([]);
//   const [filteredPosts, setFilteredPosts] = useState([]);
//   const [search, setSearch] = useState("");
//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => res.json())
//       .then((data) => {
//         setPosts(data);
//         setFilteredPosts(data);
//       });
//   }, []);

//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     const result = posts.filter((post) =>
//       post.title.toLowerCase().includes(value.toLowerCase()),
//     );
//     setFilteredPosts(result);
//   };

//   return (
//     <div>
//       <h2>Post Search</h2>

//       <input
//         type="text"
//         placeholder="Search by title.."
//         value={search}
//         onChange={handleSearch}
//       />
//       <ul>
//         {filteredPosts.map((post) => (
//           <li key={post.id}>
//             <b>{post.title}</b>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// export default App;

//Bài 5

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch(() => setError("Cannot fetch todos"));
  }, []);
  const addTodo = async () => {
    if (!title.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          completed: false,
        }),
      });
      const newTodo = await res.json();
      setTodos([...todos, newTodo]);
      setTitle("");
    } catch {
      setError("Failed to add todo");
    }
    setLoading(false);
  };
  const deleteTodo = async (id) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: "DELETE",
      });

      setTodos(todos.filter((todo) => todo.id !== id));
    } catch {
      setError("Failed to delete todo");
    }
  };
  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo CRUD</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Form */}
      <input
        type="text"
        placeholder="Enter todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTodo} disabled={loading}>
        {loading ? "Adding..." : "Add"}
      </button>

      {/* List */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
