import axios from "axios";
import ItemList from "./ItemList";
import "./style.css";
import { useEffect, useState } from "react";
import User from "./models/user.ts";

function App() {
  const [user, setUser] = useState(new User());
  useEffect(() => {
    axios.get("/data.json").then((response) => {
      const data = response.data;

      setUser(data[0]);
    });
  }, []);

  return (
    <>
      <video
        src="/logo.mp4"
        id="bg-video"
        muted
        autoPlay
        loop
        playsInline
      ></video>
      <header>
        
        <div className="logo-img">
          <img src="logo.png" alt="" />
        </div>
      </header>
      
      {user.firstname ? <ItemList user={user} /> : ""}
     
      
    </>
  );
}

export default App;

