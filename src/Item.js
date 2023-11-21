import { useState } from "react";
import { MoviePlayer } from "./components/MoviePlayer";
function Item({ user, type }) {
  var item;
  
  switch (type) {
    case "name":
      item = <NameItem user={user} />;
      break;
    case "skills":
      item = <SkillItem user={user} />;
      break;
    case "experience":
      item = <ExperienceItem user={user} />;
      break;
    case "projects":
      item = <ProjectsItem user={user} />;
      break;
    case "aboutme":
      item = <AboutMeItem user={user} />;
      break;
    case "contactinfo":
      item = <ContactItem user={user} />;
      break;
    case "hobbies":
      item = <Hobbies user={user} />;
      break;
  }
  return (
    <div className={type + " item"} onClick={opener}>
      <button className="closeitembtn s-btn" type="button">
        X
      </button>

      {item}
    </div>
  );
}
export default Item;

function Hobbies({ user }) {
  const { hobbies } = user;
  var list = [];
  hobbies.map((hobbie) => {
    list.push(<li>{hobbie}</li>);
  });
  return (
    <>
      <h1 className="item-label-text">Hobbies </h1>
      <div>
        <ul>{list}</ul>
      </div>
    </>
  );
}
function ContactItem({ user }) {
  const { contacts } = user;
  var list = [];
  contacts.map((contact) => {
    list.push(<li>{contact}</li>);
  });
  return (
    <>
      <h1 className="item-label-text">Contact </h1>
      <div>
        <ul>{list}</ul>
      </div>
    </>
  );
}
function AboutMeItem({ user }) {
  return (
    <>
      <h1 className="item-label-text">About me</h1>
      <div className="aboutmetext">
        <p>{user["aboutme"]}</p>
      </div>
    </>
  );
}
function ProjectsItem({ listOfProjects }) {
  const [viewProject, setView] = useState("Video Player");

  function vala(e) {
    console.dir(e.target.value);
    setView(e.target.value);
  }
  return (
    <>
      <h1 className="item-label-text">Projects</h1>
      <div>
        <select onChange={(e) => vala(e)}>
          <option>Movie Player</option>
          <option selected>Video player</option>
          <option>Virtual Room (Unity 3D)</option>
        </select>
        <ul style={{ overflow: "auto" }}>
          <li>
            <h2>{viewProject}</h2>
            {viewProject === "Movie Player" ? (
              <MoviePlayer />
            ) : viewProject === "Virtual Room (Unity 3D)" ? (
              ""
            ) : viewProject === "Video player" ? (
              ""
            ) : (
              ""
            )}
          </li>
        </ul>
      </div>
    </>
  );
}
function ExperienceItem({ user }) {
  const { experiences } = user;
  var list = [];
  experiences.map((experience) => {
    list.push(
      <li>
        <h2>{experience.organization}</h2>
        {experience["job"]}
        <p>{experience.description}</p>
      </li>
    );
  });

  return (
    <>
      <h1 className="item-label-text">Experience</h1>
      <div className="experiencelist">
        <ul>{list}</ul>
      </div>
    </>
  );
}
function NameItem({ user }) {
  return (
    <>
      <section id="profile-pic">
        <img src={`${user["profileimgurl"]}`} alt="" />
      </section>
      <section>
        <h1>{`${user["firstname"]} ${user["lastname"]}`}</h1>
        <p>{user["profession"]}</p>
      </section>
    </>
  );
}
function SkillItem({ user }) {
  const { skills } = user;
  var list = [];
  skills.forEach((skill) => {
    list.push(
      <>
        <div>
          <img src={skill.icon} alt={skill.text}></img>
        </div>
      </>
    );
  });
  return (
    <>
      <h1 className="item-label-text">Skills</h1>
      <div className="skillitemist">
        {list}

        {/* <p>3D modelling (3ds Max)</p> */}
      </div>
    </>
  );
}
function opener(e) {
  e.preventDefault();

  e.target.classList.toggle("opened", true);
}
