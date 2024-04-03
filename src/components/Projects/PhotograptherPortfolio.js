import VSButton from "../VSButton";

function PhotograptherPortfolio() {
  const imgStyle = {
    width: "100%",
    height: "100%",
    borderRadius: "20px",
    background:
      "linear-gradient(to right, rgb(245, 173, 125) 0%, rgb(255, 246, 231) 50%, rgb(245, 173, 125) 80%)",
    border: "2px solid transparent",

  };
  return (
    <>
      <figure
        style={{
          width: "90%",
          maxWidth: "1000px",
          textAlign: "center",
        }}
      >
        <div>
          <img style={imgStyle} src="/image/yosias G.png"></img>
        </div>
        <figcaption>
          <p>
            This website integrates Unsplash's API to retrieve client's pictures
            and showcase in the portfolio
          </p>
          <VSButton link={"https://yozz1.pages.dev"} />
        </figcaption>
      </figure>
    </>
  );
}
export default PhotograptherPortfolio;
