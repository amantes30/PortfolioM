function Header({ getCNData, getData }) {
  return (
    <header>
      <button className="links en" onClick={getData}>
        EN
      </button>
      <p>|</p>
      <button className="links cn" onClick={getCNData}>
        中文
      </button>
    </header>
  );
}
export default Header;
