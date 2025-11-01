import { useState,useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import UserCard from "./components/UserCard";
import Header from "./components/Header";
function App() {
  let [data, setData] = useState([]);
  async function getData() {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    res = await res.json();
    setData(res);
  }
  useEffect(() => {
    getData();
    return () => {};
  }, []);

  return (
    <>
      <div className="main">
        <Header></Header>
        <div>
          {data.map((ele, idx) => {
            return <UserCard ele={ele} key={idx}></UserCard>;
          })}
        </div>
      </div>
    </>
  );
}

export default App;
