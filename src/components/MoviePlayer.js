import { useState } from "react";

export function MoviePlayer() {
  const [movieUrl, setMovieUrl] = useState("tt0133093");
  function getMovie(e) {
    let id = e.target.form.elements["movieId"].value.split("/")[4];
    setMovieUrl(id);
  }
  return (
    <>     
      <div style={{ height: '500px', }}>
        <iframe
          style={{ width: "100%", height: "100%", borderRadius: "50px" }}
          allowFullScreen
          src={"https://vidsrc.to/embed/movie/" + movieUrl}
        ></iframe>
      </div>
    </>
  );
}
