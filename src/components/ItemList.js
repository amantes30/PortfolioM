import { useEffect } from "react";
import { AboutMeItem, ExperienceItem, ProjectsItem, SkillItem } from "./Item";

function ItemList({ user }) {
  return (
    <>
      <div className="wrapper">
        <AboutMeItem
          username={user.idinfo[0].firstname}
          profession={user.idinfo[0].profession}
          nationality={user.idinfo[0].nationality}
        />
        <SkillItem skills={user.skills} />
        <ExperienceItem experiences={user.experiences} />
        <ProjectsItem projects={user.projects} />
      </div>
    </>
  );
}
export default ItemList;
