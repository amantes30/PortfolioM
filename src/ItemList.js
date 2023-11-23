import Item from "./Item";

function ItemList({ user }) {

  return (
    <>
      <div className="wrapper">      
        <Item user={user} type={"skills"} title={"Skills"}/>
        <Item user={user} type={"experience"} title={"Experience"} />
        <Item user={user} type={"projects"} title={"Projects"}/>        
        <Item user={user} type={"aboutme"} title={"About me"}/>       
        <Item user={user} type={"name"} />
        <Item user={user} type={"contactinfo"} title={"Contact"}/>   
        <Item user={user} type={"hobbies"} title={"Hobbies"}/>   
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
  // const AdditemBtn = document.querySelector("#additembtn");
  // e.target.classList.toggle("opened", true);
  // form.classList.add("on");
}

