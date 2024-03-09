import { useEffect, useState } from "react";
import { MoviePlayer } from "./MoviePlayer";
import WeatherForecastProject from "./WeatherForecastProject";
import MovieSearchLink from "./MovieSearchLink";
import PhotograptherPortfolio from "./PhotograptherPortfolio";
function Item({ user, type, title }) {
  var item;

  // eslint-disable-next-line default-case
  switch (type) {
    case "name":
      item = <NameItem key={8} idinfo={user} />;
      break;
    case "skills":
      item = <SkillItem key={9} skills={user} />;
      break;
    case "experience":
      item = <ExperienceItem key={10} experiences={user} />;
      break;
    case "projects":
      item = <ProjectsItem key={11} />;
      break;
    case "aboutme":
      item = <AboutMeItem key={12} aboutme={user} />;
      break;
    case "hobbies":
      item = <Hobbies key={14} hobbies={user} />;
      break;
    case "languages":
      item = <Langauges key={15} languages={user} />;
      break;
  }
  return (
    <div className={type + " item hidden"}>
      <h1 className="item-label-text unclickable">{title} </h1>
      {item}
    </div>
  );
}
export default Item;

function Langauges({ languages }) {
  var list = [];
  var keyy = 30;
  languages.map((lang) => {
    list.push(<li key={keyy}>{lang}</li>);
    keyy++;
  });
  return (
    <div>
      <ul>{list}</ul>
    </div>
  );
}
function Hobbies({ hobbies }) {
  var list = [];
  var keyy = 16;
  hobbies.map((hobbie) => {
    keyy++;

    return list.push(<li key={keyy}>{hobbie}</li>);
  });
  return (
    <>
      <div>
        <ul>
          <h3 style={{ display: "contents" }}>
            <div>
              <img src="/image/val-logo-small.png"></img>
            </div>
            {list}
          </h3>
        </ul>
      </div>
    </>
  );
}
function ContactItem({ contacts }) {
  var list = [];
  var keyy = 30;
  contacts.map((contact) => {
    if (!contact) {
      return "";
    }
    keyy++;
    return list.push(
      <li key={keyy}>
        <img alt="" className="icon" src={contact.icon} /> {contact.value}
      </li>
    );
  });
  return (
    <>
      <div>
        <ul className="contact-list">{list}</ul>
      </div>
    </>
  );
}
function AboutMeItem({ aboutme }) {
  return (
    <>
      <div className="aboutmetext">
        <h1>{aboutme}</h1>
      </div>
    </>
  );
}
function ProjectsItem() {
  const [viewProject, setView] = useState(4);
  const [myitem, setmyitem] = useState("");  
  useEffect(()=>{
    SelectItem(viewProject);
  }, [viewProject])
  
  function SelectItem(num){
    console.log(num)
    switch (num) {
      case 0:
        setmyitem(<MovieSearchLink />)        
        break;
      case 1:
        setmyitem(<MoviePlayer />)  
        break;
      case 2:
        setmyitem(<WeatherForecastProject />)     
        break;
      case 3:
        setmyitem(<WeatherForecastProject />)        
        break;
      case 4:
        setmyitem(<PhotograptherPortfolio />)                
        break;
      default:
        setmyitem(<PhotograptherPortfolio />)        
        break;
    }
    setView(parseInt(num))
   
   
  }
  
 

  return (
    <>
      <div>
        <select
          title="project-select"
          defaultValue={viewProject}
          className="project-dropdown-select"
          onChange={(e) => setView(parseInt(e.target.value))}
        >
          <option value={0}>Movie Player</option>
          <option value={1}>Movie Search</option>
          <option value={2}>Virtual Room (Unity 3D)</option>
          <option value={3}>7-Day weather forecast</option>
          <option value={4}>Photographer Portfolio</option>
        </select>
        <ul style={{ overflow: "auto" }}>
          <li>{myitem}</li>
        </ul>
      </div>
    </>
  );
}
function ExperienceItem({ experiences }) {
  var list = [];
  var keyy = 14;
  experiences.map((experience) => {
    keyy++;
    return list.push(
      <li key={keyy}>
        <a href={"http://" + experience.link}>
          <h2>{experience.organization}</h2>
        </a>

        {experience["job"]}
        <p>{experience.description}</p>
      </li>
    );
  });

  return (
    <>
      <div className="experiencelist">
        <ul>{list}</ul>
      </div>
    </>
  );
}
function NameItem({ idinfo }) {
  var data = idinfo[0];
  return (
    <>
      <section id="profile-pic" className="unclickable">
        <img src={`${data["profileimgurl"]}`} alt="" />
      </section>
      <section className="unclickable">
        <img src="/Amanuel.png" width={"150px"}></img>
        {/* <h1>{`${data["firstname"]} ${data["lastname"]}`}</h1> */}
        <p>{data["profession"]}</p>
        <p>{data["nationality"]}</p>
      </section>
    </>
  );
}
function SkillItem({ skills }) {
  var list = [];
  var keyy = 22;
  skills.forEach((skill) => {
    keyy++;
    list.push(
      <li key={keyy}>
        <a href={skill.link} key={keyy}>
          <img
            className="skill-icons shadowed"
            src={skill.icon}
            alt={skill.text}
          ></img>
        </a>
      </li>
    );
  });
  return (
    <>
      <div className="skillitemist">
        <ul>{list}</ul>

        {/* <p>3D modelling (3ds Max)</p> */}
      </div>
    </>
  );
}
function opener(e) {
  e.target.classList.toggle("opened", true);
}
