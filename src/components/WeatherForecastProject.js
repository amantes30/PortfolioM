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
        }}
      >
        <div>
          <img style={imgStyle} src="/image/weathersite.png"></img>
        </div>
        <figcaption>
          <p>
            Website using React framework. This website uses 7Timer API to
            retrieve 7 day weather forecast for different cities
          </p>
          <a href="https://weather-forecast-eta-seven.vercel.app">
            Visit Website
          </a>
        </figcaption>
      </figure>
    </>
  );
}

export default WeatherForecastProject;
