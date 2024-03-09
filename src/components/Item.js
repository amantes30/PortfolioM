import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { MoviePlayer } from "./MoviePlayer";
import WeatherForecastProject from "./WeatherForecastProject";
import MovieSearchLink from "./MovieSearchLink";
import PhotograptherPortfolio from "./PhotograptherPortfolio";
function Item({ user, type, title }) {
  var item;

  // eslint-disable-next-line default-case
  switch (type) {
    case "name":
      item = <NameItem key={uuidv4()} idinfo={user} />;
      break;
    case "skills":
      item = <SkillItem key={uuidv4()} skills={user} />;
      break;
    case "experience":
      item = <ExperienceItem key={uuidv4()} experiences={user} />;
      break;
    case "projects":
      item = <ProjectsItem key={uuidv4()} />;
      break;
    case "aboutme":
      item = <AboutMeItem key={uuidv4()} aboutme={user} />;
      break;
    case "hobbies":
      item = <Hobbies key={uuidv4()} hobbies={user} />;
      break;
    case "languages":
      item = <Langauges key={uuidv4()} languages={user} />;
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
 
  languages.map((lang) => {
    list.push(<li key={uuidv4()}>{lang}</li>);
    
  });
  return (
    <div>
      <ul>{list}</ul>
    </div>
  );
}
function Hobbies() {
  
  const hobbiesList = ["/image/val-logo-small.png", "/icons/3dsmax.png", 
  "/image/blender.png", "/icons/twitch.png"
];
  const list = hobbiesList.map((iconUrl) => {
    
    let altName = iconUrl.split('/')[2].split('.')[0];
    return (
      <li style={{ height: "60px"}} key={uuidv4()}>
        <img alt={altName} style={{width:"100%", height: "100%"}} src={iconUrl}></img>
      </li>
    );
  });
  return (
    <>
      <div>
        <ul>{list}</ul>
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
  useEffect(() => {
    SelectItem(viewProject);
  }, [viewProject]);

  function SelectItem(num) {
    console.log(num);
    switch (num) {
      case 0:
        setmyitem(<MovieSearchLink />);
        break;
      case 1:
        setmyitem(<MoviePlayer />);
        break;
      case 2:
        setmyitem(<WeatherForecastProject />);
        break;
      case 3:
        setmyitem(<WeatherForecastProject />);
        break;
      case 4:
        setmyitem(<PhotograptherPortfolio />);
        break;
      default:
        setmyitem(<PhotograptherPortfolio />);
        break;
    }
    setView(parseInt(num));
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
  
  experiences.map((experience) => {
    
    return list.push(
      <li key={uuidv4()}>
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
  
  skills.forEach((skill) => {
    
    list.push(
      <li key={uuidv4()}>
        <a href={skill.link} key={uuidv4()}>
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
