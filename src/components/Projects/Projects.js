import VSButton from "../VSButton";

export function MoviePlayer() {
  let movieUrl = "tt0133093";
  return (
    <>
      <div style={{ width: "90%", maxWidth: '500px', height: '300px'}}>
        <iframe
          style={{ width: "100%", height: "100%", borderRadius: "50px" }}
          allowFullScreen
          src={"https://vidsrc.to/embed/movie/" + movieUrl}
        ></iframe>
      </div>
      <p>This player is powered by a third party company. Please beware of the Ads</p>
    </>
  );
}

export function MovieSearchLink() {
  const imgStyle = {
    width: "100%",
    height: "100%",
    borderRadius: "20px",
    background:
      "linear-gradient(to right, rgb(245, 173, 125) 0%, rgb(255, 246, 231) 50%, rgb(245, 173, 125) 80%)",
    border: "1px solid transparent",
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
          <img style={imgStyle} src="/image/moviesearch.png"></img>
        </div>
        <figcaption>
          <p>This website uses TVMaze API to search for movies</p>
          <VSButton link={"https://amantes30.github.io/MovieSearch/"} />
        </figcaption>
      </figure>
    </>
  );
}
export function WeatherForecastProject() {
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
          <img style={imgStyle} src="/image/weathersite.png"></img>
        </div>
        <figcaption>
          <p>
            This website uses 7Timer API to retrieve 7 day weather forecast for
            different cities
          </p>
          <VSButton link={"https://weather-forecast-eta-seven.vercel.app"} />
        </figcaption>
      </figure>
    </>
  );
}
export function PhotograptherPortfolio() {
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
