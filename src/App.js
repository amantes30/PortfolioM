import axios from "axios";
import ItemList from "./components/ItemList.js";
import "./styles/style.css";
import { useEffect, useState } from "react";
import User from "./models/user.ts";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";

function App() {
  const [user, setUser] = useState(new User());
 
  useEffect(() => {
    axios.get(`${process.env.REACT_APP_MY_DATA}.json`).then((response) => {
      const data = response.data;
      
      setUser(data[0]);
    });
  }, []);

  return (
    <>
    <div  id="bg-video">
    <img src="/logo1.png"/>
    </div>
      {/* <video
        src="/logo.mp4"
        id="bg-video"
        muted
        autoPlay
        loop
        playsInline
      ></video> */}
      <Header />
      {user.idinfo ? <ItemList user={user} /> : ""}
      <Footer />
    </>
  );
}

export default App;

