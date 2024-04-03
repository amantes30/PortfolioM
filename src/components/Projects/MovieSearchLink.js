import VSButton from "../VSButton";

function MovieSearchLink(){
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
          maxWidth: '1000px',
          textAlign:"center"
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
    )
}

export default MovieSearchLink;