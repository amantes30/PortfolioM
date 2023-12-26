import axios from "axios";
import ItemList from "./ItemList";
import logo from "./logo.svg";
import "./style.css";
import { useEffect, useState } from "react";
import User from "./models/user.ts";

function App() {
  const [user, setUser] = useState(new User());
  useEffect(() => {
    axios.get("/data.json").then((response) => {
      const data = response.data;
      const temp = {
        ...new User(),
        firstname: data.firstname,
        lastname: data.lastname,
        profession: data.profession,
        profileimgurl: data.profileimgurl,
        aboutme: data.aboutme,
        experiences: data.experiences,
        skills: data.skills,
        hobbies: data.hobbies,
      };

      setUser(data[0]);
      console.log(data);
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

function getData(user, setUser) {}
