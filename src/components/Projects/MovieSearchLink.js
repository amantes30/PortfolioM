import VSButton from "../VSButton";

function MovieSearchLink(){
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