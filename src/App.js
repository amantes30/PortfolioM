import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

import ItemList from "./components/ItemList.js";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "./styles/style.css";
import "./styles/App.css";
import LoadScreen from "./components/LoadScreen.js";
import User from "./models/user.ts";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoadStatus] = useState(true);
  const [socket, setSocket] = useState(null);
  const [site, setSite] = useState("");
  const getData = async () => {
    if (site === "en") {
      return;
    }
    setLoadStatus(true);
    axios
      .get(`${process.env.REACT_APP_SERVER_URL}/admininfo`, {
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "1",
        },
      })
      .then((res) => {
        setLoadStatus(false);
        setUser(new User(res.data[0]));
        document.querySelector(".links.en").classList.toggle("active", true);
        document.querySelector(".links.cn").classList.toggle("active", false);
        setSite("en");
      })
      .catch((err) => {
        alert(err);
      });
  };
  const getCNData = async () => {
    if (site !== "cn") {
      setLoadStatus(true);
      axios
        .get(`/cn_data.json`)
        .then((res) => {
          setLoadStatus(false);
          setUser(new User(res.data[0]));
          document.querySelector(".links.cn").classList.toggle("active", true);
          document.querySelector(".links.en").classList.toggle("active", false);
          setSite("cn");
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  useEffect(() => {
    setSite("en");
    initSocket();
  }, []);

  function initSocket() {
    // set headers for the request
    const socket = io(process.env.REACT_APP_SERVER_URL, {
      Headers: {
        "ngrok-skip-browser-warning": "1",
      },
      extraHeaders: {
        "ngrok-skip-browser-warning": "1",
      },
    });
    socket.on("connect", () => {
      getData();
      axios
        .get(`${process.env.REACT_APP_SERVER_URL}/connect`, {
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "1",
          },
        })
        .then(() => {
          console.log({ success: "connected to api" });
        });
    });
    socket.on("message", (data) => {
      MakeMessageHtml(data);
    });
    socket.on("setuser", async (data) => {
      window.localStorage.setItem("email", data.email);
      window.localStorage.setItem("roomID", data.roomId);
      const opt = {
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "1",
        },
        params: {
          roomId: data.roomId,
          email: data.email,
        },
      };
      await axios
        .get(`${process.env.REACT_APP_SERVER_URL}/history`, opt)
        .then((res) => {
          //console.log(res);
          res.data.forEach((data) => {
            MakeMessageHtml(data);
          });
        })
        .catch((err) => {
          console.log(err);
        });
      setLoadStatus(false);
    });
    socket.on("admin-joined-room", () => {
      const chatForm = document.getElementById("chat-form");
      const messages = document.getElementById("messages");
      const li = document.createElement("li");
      const p = document.createElement("p");
      p.textContent = `Aman has joined you!`;

      li.appendChild(p);
      messages.appendChild(li);

      chatForm.reset();

      messages.scrollTop = messages.scrollHeight;
    });
    socket.on("disconnect", (socket) => {});
    setSocket(socket);
  }
  return (
    <>
      <Header getCNData={getCNData} getData={getData} />
      {user ? (
        <ItemList
          itemInfo={{
            user: user,
            socket: socket,
            setLoadStatus: setLoadStatus,
            site: site,
          }}
        />
      ) : (
        ""
      )}
      <Footer />
      {loading && <LoadScreen />}
    </>
  );
}

export default App;

function MakeMessageHtml(data) {
  const chatForm = document.getElementById("chat-form");
  const messages = document.getElementById("messages");
  const li = document.createElement("li");
  const p = document.createElement("p");
  p.textContent = data.message;
  li.className = data.sender === "admin" ? "msg" : "msg i";
  li.appendChild(p);
  messages.appendChild(li);
  chatForm.reset();
  messages.scrollTop = messages.scrollHeight;
}
