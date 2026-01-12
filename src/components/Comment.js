import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/comments";

function Comments() {
    const [posts, setPosts] = useState([]);
    const [id, setid] = useState(0);
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [body, setbody] = useState("");

    useEffect(() => {
        axios.get(API_URL)
            .then(res => {
                setPosts(res.data.slice(0, 5));
            })
            .catch(err => console.log(err));
    }, []);

    const addPost = () => {
        if (!name || !email || !body) {
            alert("Field should not be empty !!!");
            return;
        }
        axios.post(API_URL, {
            id,
            name,
            email,
            body
        })
            .then(res => {
                setPosts([...posts, res.data]);
                setid(0);
                setname("");
                setemail("");
                setbody("");
                alert("post added successfully jollyy😉");
            })
            .catch(err => console.log(err));
    };

    return (
        <div>
            <h3>Comment List</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>EMAIL</th>
                        <th>BODY</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map(post => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.name}</td>
                            <td>{post.email}</td>
                            <td>{post.body}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td></td>
                        <td>
                            <input
                                className="form-control"
                                placeholder="Enter Name"
                                value={name}
                                onChange={(e) => setname(e.target.value)}
                            />
                        </td>
                        <td>
                            <input
                                className="form-control"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setemail(e.target.value)}
                            />
                        </td>
                        <td>
                            <input
                                className="form-control"
                                placeholder="Enter Body"
                                value={body}
                                onChange={(e) => setbody(e.target.value)}
                            />
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}

export default Comments;
