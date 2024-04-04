import { useEffect } from "react";

function Header() {
  useEffect(()=>{
    const nameCard = document.querySelector(".name-card")
    nameCard.addEventListener("click", ()=>{
      nameCard.classList.toggle("open")
      
    })
  }, [])
  return (
    <header>
      <div className="name-card">
        <div className="profile-pic">
          <img src="/image/1024x1024.png" alt=""/>
        </div>
        <div className="info">
          <p>Amanuel</p>
          <p>Age: 24</p>
        </div>
        <div className="listdropdown">
          <p>I'm currently studying my MS degree in Computer Science at NUAA</p>
        </div>
      </div>
      <div className="logo-img">
        <img src="image/logo.svg" alt="" />
      </div>
     
    </header>
  );
}

export default Header;