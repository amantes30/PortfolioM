import Item from "./Item";
import { useEffect, useState } from "react";
import { MoviePlayer } from "./components/MoviePlayer";
function ItemList({ user }) {
  openItem();
  closeItem();
  return (
    <>
      <div className="wrapper">
        <Item user={user} type={"name"} />
        <Item user={user} type={"skills"} />
        <Item user={user} type={"experience"} />
        <Item user={user} type={"projects"} />
        <Item user={user} type={"aboutme"} />       
        <Item user={user} type={"contactinfo"} />   
        <Item user={user} type={"hobbies"} />   
        <div id="additembtn" className="item " onClick={(e) => openFrom(e)}>
          <h1>+</h1>
        </div>
      </div>
      <div id="addcontentform" className="">
        <form action="">
          <label htmlFor="title">Title</label>
          <input type="text" id="title" />
          <label htmlFor="content">Content</label>
          <input type="text" id="content" />
          <label htmlFor="description">
            Description{" "}
            <span>
              Description will only be shown after the item is clicked
            </span>
          </label>
          <textarea name="" id="description" cols="30" rows="10"></textarea>
          <section>
            <button className="p-btn">+</button>
            <button className="s-btn">-</button>
          </section>

          <section>
            <button className="p-btn">Confirm</button>
            <button className="s-btn" id="canceladdbtn">
              Cancel
            </button>
          </section>
        </form>
      </div>
    </>
  );
}
export default ItemList;






function openFrom(e) {
  const form = document.querySelector("#addcontentform");
alert("Only admin can add contents to this site")
  const AdditemBtn = document.querySelector("#additembtn");
  e.target.classList.toggle("opened", true);
  form.classList.add("on");
}
function openItem() {
  const form = document.querySelector("#addcontentform");

  const AdditemBtn = document.querySelector("#additembtn");
}
function closeItem() {
  const closeItemBtn = document.querySelectorAll(".closeitembtn");
  closeItemBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      btn.parentNode.classList.toggle("opened", false);
    });
  });
}
