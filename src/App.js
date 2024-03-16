import axios from "axios";
import ItemList from "./components/ItemList.js";
import "./styles/style.css";
import "./styles/App.css";
import { useEffect, useState } from "react";
import User from "./models/user.ts";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";


function App() {
  const [user, setUser] = useState(new User());

  const getData = async () => {
    axios
      .get("https://omstudioapi.onrender.com/whoami")
      .then((res) => {
        console.log(res.data);
        const data = res.data;
        setUser(data);
      })
      .catch((err) => {
        console.log("Error " + err);
      });
  };

  useEffect(() => {
    getData()
  }, []);

  return (
    <>
      <Header />
      {user.idinfo ? <ItemList user={user} /> : ""}
      <Footer />
    </>
  );
}

export default App;
