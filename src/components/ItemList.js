import { AboutMeItem, ExperienceItem, Hobbies, ProjectsItem, SkillItem } from "./Item";

function ItemList({ user }) {
  return (
    <>    
      <div className="wrapper">
        <AboutMeItem aboutme={user.aboutme}/>
        <SkillItem skills={user.skills}/>
        <ExperienceItem experiences={user.experiences}/>
        <ProjectsItem projects={user.projects}/>     
        {/* <Hobbies hobbies={user.hobbies}/>        */}
      </div>
    </>
  );
}
export default ItemList;
