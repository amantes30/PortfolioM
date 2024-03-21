import axios from "axios";
import ItemList from "./components/ItemList.js";
import "./styles/style.css";
import "./styles/App.css";
import { useEffect, useState } from "react";
import User from "./models/user.ts";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'

function App() {
  const [user, setUser] = useState(new User());
  const [loading, setLoader] = useState(true);
  const getData = async () => {
    axios
      .get("https://apii.amantes30.com/amantes30/info")
      .then((res) => {
        console.log(res.data[0]);
        const data = res.data[0];
        setLoader(false)
        setUser(data);
      })
      .catch((err) => {
        console.log("Error " + err);
      });
  };
  function LoadingScreen(){
    return(
      <div className={loading? "load-wrapper" : 'load-wrapper off'}>
        <div className="spinner-grow text-primary" role="status">
        <span className="visually-hidden">Loading</span>
        </div>
      </div>
    )
  }

  useEffect(() => {
    getData()
  }, []);

  return (
    <>
    <LoadingScreen/>
      <Header />
      {user.idinfo ? <ItemList user={user} /> : ""}
      <Footer />
    </>
  );
}

export default App;
