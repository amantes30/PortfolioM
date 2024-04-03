import VSButton from "../VSButton";

function WeatherForecastProject() {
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
          textAlign:"center"
        }}
      >
        <div>
          <img style={imgStyle} src="/image/weathersite.png"></img>
        </div>
        <figcaption>
          <p>
            This website uses 7Timer API to
            retrieve 7 day weather forecast for different cities
          </p>
          <VSButton link={"https://weather-forecast-eta-seven.vercel.app"} />
        </figcaption>
      </figure>
    </>
  );
}

export default WeatherForecastProject;
