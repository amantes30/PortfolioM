export default function LoadScreen() {
  const pStyle = {
    maxWidth: "350px",
    textAlign: "center",
  };
  return (
    <div className="load-wrapper">
      <div className="spinner-grow text-primary" role="status">
        <span className="visually-hidden">Loading</span>
      </div>
      <p style={pStyle}>
        The site is accessing data from <a href="https://render.com/">render</a>
        . Hence, it might take few seconds to start the server. Thanks for your
        patience
      </p>
    </div>
  );
}
