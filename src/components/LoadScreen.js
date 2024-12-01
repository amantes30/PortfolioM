export default function LoadScreen() {
  const pStyle = {
    maxWidth: "350px",
    textAlign: "center",
  };
  return (
    <div className="load-wrapper">
      {/* <div className="spinner-grow text-primary" role="status">
        <span className="visually-hidden">Loading</span>
      </div> */}
      <p style={pStyle}>
        The site is hosted on my personal machine. Hence, if it's not loading in 5 seconds,
        it is probably being updated. Please check back later.
      </p>
    </div>
  );
}
