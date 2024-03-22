import Item from "./Item";

function ItemList({ user }) {
  return (
    <>
    
      <div className="wrapper">
      <div className="pfp" style={{width: "100%", maxWidth: "900px", scrollSnapAlign:"center"}}>
        <img
        style={{objectFit:"cover"}}
          width={"100%"}
          height={"100%"}
          alt="pfp"
          src="/image/1024x1024.png"
        ></img>
      </div>
        <Item key={4} user={user.aboutme} type={"aboutme"} title={""} />

        <Item key={1} user={user.skills} type={"skills"} title={"Skills"} />
        <Item
          key={2}
          user={user.experiences}
          type={"experience"}
          title={"Work Experience"}
        />
        <Item
          key={3}
          user={user.projects}
          type={"projects"}
          title={"Projects"}
        />

        <Item key={7} user={user.hobbies} type={"hobbies"} title={"Hobbies"} />
        <Item
          key={8}
          user={user.languages}
          type={"languages"}
          title={"Languages"}
        />
      </div>
    </>
  );
}
export default ItemList;
