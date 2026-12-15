import { v4 as uuidv4 } from "uuid";
import Message from "../models/message.ts";
import axios from "axios";
import "../styles/style.css";
import { LoadScreen2 } from "./LoadScreen";
import React, { useEffect, useRef } from "react";

let interval;
export function Page({ itemInfo, type }) {
  let item = <></>;

  switch (type) {
    case "skills":
      item = <Skills itemInfo={itemInfo} />;
      break;

    case "chatbox":
      item = <ChatBox itemInfo={itemInfo} />;
      break;
    default:
      break;
  }
  return item;
}

function ChatBox({ itemInfo }) {
  const knownMessageIds = useRef(new Set());
  const pollingInterval = useRef(null);

  useEffect(() => {
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, []);

  const startPolling = (roomId) => {
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
    }

    pollingInterval.current = setInterval(async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/history`,
          {
            params: { roomId },
          }
        );

        const messages = document.getElementById("messages");

        response.data.forEach((data) => {
          const messageId = String(data.id);

          if (knownMessageIds.current.has(messageId)) {
            return;
          }

          knownMessageIds.current.add(messageId);

          const li = document.createElement("li");
          const p = document.createElement("p");

          p.textContent = data.message;
          li.dataset.messageId = messageId;
          li.className = data.sender === "admin" ? "msg" : "msg i";
          li.appendChild(p);
          messages.appendChild(li);
        });

        messages.scrollTop = messages.scrollHeight;
      } catch (error) {
        console.error("Message polling failed:", error);
      }
    }, 3000);
  };
  // const socket = itemInfo.socket;
  return (
    <>
      <div className="chat closed">
        <div className="chat-header">
          <img
            alt="logo"
            className="chat-logo"
            src="https://amantes30.github.io/icons/SVG/logo(new).svg"
          ></img>

          <button className="chat-close" onClick={toggleChat}>
            <img src="/close.svg" />
          </button>
        </div>
        <div className="chat-body">
          <ul id="messages">
            <li></li>
          </ul>

          <form
            id="chat-form"
            style={{ display: "none" }}
            onSubmit={async (e) => {
              e.preventDefault();

              const message = e.target.message.value.trim();
              const email = window.localStorage.getItem("email");
              const roomId = window.localStorage.getItem("roomID");

              if (!message || !email || !roomId) {
                alert("Please connect to the chat first.");
                return;
              }

              try {
                const res = await axios.post(
                  `${process.env.REACT_APP_API_URL}/chat`,
                  {
                    email,
                    roomId,
                    message,
                  }
                );

                const messages = document.getElementById("messages");
                const li = document.createElement("li");
                const p = document.createElement("p");

                p.textContent = message;
                li.dataset.messageId = String(res.data.id);
                knownMessageIds.current.add(String(res.data.id));
                li.className = "msg i";
                li.appendChild(p);
                messages.appendChild(li);

                e.target.reset();
                messages.scrollTop = messages.scrollHeight;
              } catch (error) {
                console.error("Message submission failed:", error);
                alert("Unable to send your message. Please try again.");
              }
            }}
          >
            {itemInfo.site === "en" ? (
              <>
                <input
                  type="text"
                  placeholder="say what?"
                  className="form-control"
                  name="message"
                  autoComplete="off"
                />

                <button type="submit" id="send-btn">
                  Send
                </button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="说什么？"
                  className="form-control"
                  name="message"
                  autoComplete="off"
                />
                <button type="submit" id="send-btn">
                  发送
                </button>
              </>
            )}
          </form>

          <form
            id="hidden-chat-form"
            onSubmit={async (e) => {
              e.preventDefault();

              const input = document.getElementById("email-input");
              input.classList.toggle("loading");
              input.readOnly = true;
              let message = "Connecting chat server";
              LoadScreen2(message, true);

              window.localStorage.setItem("email", e.target.email.value);

              axios
                .get(
                  `${process.env.REACT_APP_API_URL}/login?email=${e.target.email.value}`,
                )

                .then(async (res) => {
                  const visitor = res.data;

                  // Save visitor information
                  window.localStorage.setItem("email", visitor.email);
                  window.localStorage.setItem("roomID", visitor.roomId);

                  const messages = document.getElementById("messages");
                  messages.innerHTML = "";

                  knownMessageIds.current.clear();

                  // Load previous conversation
                  const historyRes = await axios.get(
                    `${process.env.REACT_APP_API_URL}/history`,
                    {
                      params: { roomId: visitor.roomId },
                    }
                  );

                  historyRes.data.forEach((data) => {
                    const li = document.createElement("li");
                    const p = document.createElement("p");

                    p.textContent = data.message;
                    li.dataset.messageId = String(data.id);
                    knownMessageIds.current.add(String(data.id));
                    li.className = data.sender === "admin" ? "msg" : "msg i";
                    li.appendChild(p);
                    messages.appendChild(li);
                  });
                  startPolling(visitor.roomId);

                  // Welcome message
                  const li = document.createElement("li");
                  const p = document.createElement("p");

                  writeAnim(
                    `Welcome to the chat. Please give me a few seconds to connect to the server.\nFeel free to put in your inquiry, I can read it when I'm online.`,
                    p,
                    5
                  );

                  li.className = "msg";
                  li.appendChild(p);
                  messages.appendChild(li);

                  // Switch to message form
                  e.target.reset();
                  e.target.style.display = "none";
                  document.getElementById("chat-form").style.display = "flex";

                  messages.scrollTop = messages.scrollHeight;
                  LoadScreen2(message, false)
                })

                .catch((err) => {
                  alert("Error connecting to the server");
                });
            }}
          >
            {itemInfo.site === "en" ? (
              <input
                type="email"
                placeholder="Your Email"
                className="form-control"
                name="email"
                autoComplete="off"
                required
                id="email-input"
              />
            ) : (
              <input
                type="email"
                placeholder="电子邮件"
                className="form-control"
                name="email"
                autoComplete="off"
                required
                id="email-input"
              />
            )}

            <button type="submit" id="send-btn">
              set
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
function Skills({ itemInfo }) {
  var list = [];
  var list2 = [];
  var list3 = [];
  itemInfo.user.skills.forEach((skill) => {
    switch (skill.type) {
      case "lang":
        list.push(
          <li key={uuidv4()} className={skill.text + "logo"}>
            <a href={skill.link} key={uuidv4()}>
              <img
                className="skill-icon w100 shadowed"
                src={skill.icon}
                alt={skill.text}
              ></img>
            </a>
          </li>,
        );
        break;
      case "framework":
        list2.push(
          <li key={uuidv4()} className={skill.text + "logo"}>
            <a href={skill.link} key={uuidv4()}>
              <img
                className="skill-icon w100 shadowed"
                src={skill.icon}
                alt={skill.text}
              ></img>
            </a>
          </li>,
        );
        break;
      case "tool":
        list3.push(
          <li key={uuidv4()} className={skill.text + "logo"}>
            <a href={skill.link} key={uuidv4()}>
              <img
                className="skill-icon w100 shadowed"
                src={skill.icon}
                alt={skill.text}
              ></img>
            </a>
          </li>,
        );
        break;
      default:
        break;
    }
  });
  return (
    <div
      className="page df skills"
      style={{ animationTimeline: "view(70% 10%)" }}
    >
      <div
        className="skills-animoji"
        style={{ animationTimeline: "view(70% 20%)" }}
      >
        <img className="w100" src="/image/animoji.png"></img>
      </div>

      <section className="skill-wrapper df">
        {itemInfo.site === "en" ? (
          <h2 className="g-c-text">Programming languages</h2>
        ) : (
          <h2 className="g-c-text">编程语言</h2>
        )}

        <ul className="skill-item-list df scroll-anim">
          {list}
          {list}
        </ul>
      </section>

      <section className="skill-wrapper df">
        <h2 className="g-c-text">Frameworks</h2>
        <ul className="skill-item-list df">{list2}</ul>
      </section>

      <section className="skill-wrapper df">
        {itemInfo.site === "en" ? (
          <h2 className="g-c-text">Tools</h2>
        ) : (
          <h2 className="g-c-text">工具</h2>
        )}

        <ul className="skill-item-list df scroll-anim">
          {list3}
          {list3}
        </ul>
      </section>

      {/* <p>3D modelling (3ds Max)</p> */}
    </div>
  );
}

export function toggleChat(e) {
  e.preventDefault();
  const chat = document.querySelector(".chat");
  const chatboxToggle = document.querySelector(".chatbox-toggle");
  const messages = document.getElementById("messages");
  const inputField = document.getElementById("email-input");
  if (chat.classList.contains("closed")) {
    chatboxToggle.style = "display:none";
    chat.classList.toggle("closed", false);
    messages.scrollTop = messages.scrollHeight;
    inputField.focus();

    const p = document.createElement("p");

    const li = document.createElement("li");

    // writeAnim(
    //   'Please enter your email address, then I can try to connect with you',
    //   p,
    //   10
    // )
    li.className = "msg";
    li.appendChild(p);
    messages.appendChild(li);
  } else {
    chat.classList.toggle("closed", true);
    chatboxToggle.style = "display:flex, text-align:center";
  }
}

export function writeAnim(text, element, time) {
  clearInterval(interval);
  const text_to_list = text.split("");
  let counter = 0;
  let inp = [];
  interval = setInterval(() => {
    if (counter < text_to_list.length) {
      inp.push(text_to_list[counter]);
      element.innerText = inp.join("");
      counter++;
    } else {
      clearInterval(interval);
    }
  }, time);
}
