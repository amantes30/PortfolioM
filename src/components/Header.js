function Header({ getData }) {
  return (
    <header>
      <button className="links en" onClick={()=>getData('en')}>
        EN
      </button>
      <br />
      
     
      <button className="links cn" onClick={()=>getData('cn')}>
        CN
      </button>
    </header>
  );
}
export default Header;
