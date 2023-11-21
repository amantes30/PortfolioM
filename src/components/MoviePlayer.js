import { useState } from "react";

export function MoviePlayer(){
    const [movieUrl, setMovieUrl] = useState( "tt0133093")
    function getMovie(e){
      let id = e.target.form.elements['movieId'].value.split('/')[4];
      setMovieUrl(id)
    }
    return (
      <>
       <form>
                <input name="movieId"></input>
                <button onClick={(e)=>{ e.preventDefault(); getMovie(e)}}>Play it!</button>
              </form>
              <div style={{width:"90%"}}>
                <iframe style={{width:"90%", height: "502px", borderRadius: "50px"}}  allowFullScreen src={"https://vidsrc.to/embed/movie/" + movieUrl}></iframe>
              </div>
      </>
    )
  }