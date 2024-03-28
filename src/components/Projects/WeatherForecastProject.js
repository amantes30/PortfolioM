import VSButton from "../VSButton";

function WeatherForecastProject() {
  const imgStyle = {
    width: "100%",
    height: "100%",
    borderRadius: "20px"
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
