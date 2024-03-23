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
    <div className={type + " item"}>
      <section>
        <h1 className="item-label-text">{title} </h1>
      </section>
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
    <div className="item-content">
      <div>
        <ul>{list}</ul>
      </div>
    </div>
  );
}
function Hobbies() {
  const hobbiesList = [
    "https://amantes30.github.io/icons/PNG/val-logo-small.png",
    "https://amantes30.github.io/icons/PNG/3dsmax.png",
    "https://amantes30.github.io/icons/PNG/blender.png",
    "https://amantes30.github.io/icons/PNG/twitch.png",
  ];
  const list = hobbiesList.map((iconUrl) => {
    let altName = iconUrl.split("/")[2].split(".")[0];
    return (
      <li key={uuidv4()}>
        <a href="" key={uuidv4()}>
          <img
            className="skill-icons shadowed"
            alt={altName}
            src={iconUrl}
          ></img>
        </a>
      </li>
    );
  });
  return (
    <div className="item-content">
      <ul className="hobbieslist">{list}</ul>
    </div>
  );
}

function AboutMeItem({ aboutme }) {
  return (
    <>
    <div className="pfp">
        <img
          style={{objectFit:"cover"}}
          width={"100%"}
          height={"100%"}
          alt="pfp"
          src="/image/1024x1024.png"
        ></img>
      </div>
      <h1 id="aboutmetext">Amanuel<span>{aboutme}</span></h1>
      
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
      case 1:
        setmyitem(<MovieSearchLink />);
        break;
      case 2:
        setmyitem(<MoviePlayer />);
        break;
      case 3:
        setmyitem(<WeatherForecastProject />);
        break;
      case 4:
        setmyitem(<PhotograptherPortfolio />);
        break;
    }
    setView(parseInt(num));
  }

  return (
    <div className="item-content">
      <select
        title="project-select"
        defaultValue={viewProject}
        className="project-dropdown-select"
        onChange={(e) => setView(parseInt(e.target.value))}
      >
        <option value={1}>Movie Search</option>
        <option value={2}>Movie Player</option>
        <option value={3}>7-Day weather forecast</option>
        <option value={4}>Photographer Portfolio</option>
      </select>
      <ul style={{ overflow: "auto" }}>
        <li>{myitem}</li>
      </ul>
    </div>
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
    <div className="item-content">
      <div className="experiencelist">
        <ul>{list}</ul>
      </div>
    </div>
  );
}

function SkillItem({ skills }) {
  var list = [];
  var list2 = [];
  var list3 = [];
  skills.forEach((skill) => {
    switch (skill.type) {
      case "frontend":
        list.push(
          <li key={uuidv4()} className={skill.text + "logo"}>
          <a href={skill.link} key={uuidv4()}>
            <img
              className="skill-icons shadowed"
              src={skill.icon}
              alt={skill.text}
            ></img>
          </a>
        </li>
        )
        break;
      case "db":
        list2.push(
          <li key={uuidv4()}>
          <a href={skill.link} key={uuidv4()}>
            <img
              className="skill-icons shadowed"
              src={skill.icon}
              alt={skill.text}
            ></img>
          </a>
        </li>)
        break;
      case "game":
        list3.push(
          <li key={uuidv4()}>
          <a href={skill.link} key={uuidv4()}>
            <img
              className="skill-icons shadowed"
              src={skill.icon}
              alt={skill.text}
            ></img>
          </a>
        </li>)
        break;
        default: break;
    }
 
  });
  return (
    <>
      <div className="item-content">
        <section className="skill-section">
          <h2>Web Development</h2>
          <ul className="skillitemist">{list}</ul>
        </section>

        <section className="skill-section">
          <h2>DBMS</h2>
          <ul className="skillitemist">{list2}</ul>
        </section>
      
        <section className="skill-section">
          <h2>Game Dev</h2>
          <ul className="skillitemist">{list3}</ul>
        </section>

        {/* <p>3D modelling (3ds Max)</p> */}
      </div>
    </>
  );
}
