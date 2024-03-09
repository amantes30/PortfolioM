function PhotograptherPortfolio() {
  const imgStyle = {
    width: "100%",
    height: "100%",
  };
  return (
    <>
      <h2>Photograpther Portfolio</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div>
          <img style={imgStyle} src="/image/yosias G.png"></img>
        </div>
        <a href="https://yozz1.pages.dev">Visit Website</a>
      </div>
    </>
  );
}
export default PhotograptherPortfolio;
