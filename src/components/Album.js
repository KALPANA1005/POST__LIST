import React, { useEffect, useState } from "react";
import axios from "axios";

// MOCK API URL
const API_URL = "https://jsonplaceholder.typicode.com/todos";

function Album() {

  // Create a state to store the data from URL
  const [posts, setPosts] = useState([]);

  // useEffect runs when the component is loaded
  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setPosts(res.data.slice(0,5));
      });
  }, []);

  return (
    <div>
        <h3>todos List</h3>
        <table className = 'table table-bordered' border={1}>
            <thead>
                <td>ID</td>
                <td>TITLE</td>
                <td>COMPLETED</td>
                
            </thead>
            <tbody>
                {posts.map(post => (
                    <tr key={post.id}>
                        <td>{post.title}</td>
                        <td>{post.completed}</td>
                    </tr>
                ))}
            </tbody>

        </table>
    </div>
  );
}

export default Album;
