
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
          maxWidth: '1000px'
        }}
      >
        <div>
          <img style={imgStyle} src="/image/moviesearch.png"></img>
        </div>
        <figcaption>
          <p>Website using React framework. This website uses Unsplash API to retrieve client's pictures and showcase in the portfolio</p>
          <a href="https://amantes30.github.io/MovieSearch/">Visit Website</a>
        </figcaption>
      </figure>
    </>
    )
}

export default MovieSearchLink;