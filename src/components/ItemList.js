import Item from "./Item";

function ItemList({ user }) {
  function opener(e) {
    e.target.classList.toggle("opened", true);
  }

  return (
    <>
      <div className="wrapper">
        <Item key={1} user={user.skills} type={"skills"} title={"Skills"} />
        <Item
          key={2}
          user={user.experiences}
          type={"experience"}
          title={"Experience"}
        />
        <Item
          key={3}
          user={user.projects}
          type={"projects"}
          title={"Projects"}
        />
        <Item key={4} user={user.aboutme} type={"aboutme"} title={"About me"} />
        <Item key={5} user={user.idinfo} type={"name"} />
        <Item
          key={6}
          user={user.contacts}
          type={"contactinfo"}
          title={"Contact"}
        />
        <Item key={7} user={user.hobbies} type={"hobbies"} title={"Hobbies"} />
        <Item
          key={8}
          user={user.languages}
          type={"languages"}
          title={"Languages"}
        />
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
  alert("Only admin can add contents to this site");
}
