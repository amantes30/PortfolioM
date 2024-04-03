import { useEffect } from "react";
import {
  AboutMeItem,
  ExperienceItem,
  Hobbies,
  ProjectsItem,
  SkillItem,
} from "./Item";

function ItemList({ user }) {
 
  useEffect(()=>{
    const items = document.querySelectorAll(".item");
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("show", entry.isIntersecting);
        if(entry.isIntersecting) {observer.unobserve(entry.target)}
        
      });
    },{
      root: document.querySelector(".wrapper"),
      rootMargin: '-100px',
    });
    items.forEach((item) => {
      console.log(item);
      observer.observe(item);
    });
  }, [])
  return (
    <>
      <div className="wrapper" >
        <AboutMeItem username={user.idinfo[0].firstname} profession={user.aboutme} />
        <SkillItem skills={user.skills} />
        <ExperienceItem experiences={user.experiences} />
        <ProjectsItem projects={user.projects} />
        {/* <Hobbies hobbies={user.hobbies}/>        */}
      </div>
    </>
  );
}
export default ItemList;
