import React, { useEffect, useState } from "react";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // useEffect(() => {
  //  const promise = fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => res.json())
  //     .then((data) => setUsers(data))
  //     .catch((err) => console.error(err));

  //     console.log("promise",promise);
  // }, []);

  // Promise {<pending>}
  // [[Prototype]]: Promise
  // [[PromiseState]]: "fulfilled"
  // [[PromiseResult]]: undefined

  // const fetchApi = async() => {
  //    try{
  //          const fetchApi =  fetch("https://jsonplaceholder.typicode.com/users");
  //          console.log("fetchApi",fetchApi);

  //          const  response = await fetchApi;
  //          console.log("response",response);

  //          const data = await response.json();

  //          console.log("data",data);

  //          setUsers(data)
  //    }catch(error){
  //           console.log("error",error)
  //    }
  // }

  // useEffect(() => {

  //   fetchApi();
  // },[]);

  const fetchApi = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      console.log("Full Response:", response);
      console.log("Data Only:", response.data);

      setUsers(response.data);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchApi();
  }, []);

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>User Directory</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <UserList users={users} setSelectedUser={setSelectedUser} />
        {selectedUser && <UserDetails user={selectedUser} />}
      </div>
    </div>
  );
}

export default App;
