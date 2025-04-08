import {Page} from "./Item";
import "../styles/chat.css";

function ItemList({ itemInfo }) {
  return (
    <>
      <main>
        
        <Page itemInfo={itemInfo} type={"aboutme"} />
        <Page itemInfo={itemInfo} type={"education"} />
        <Page itemInfo={itemInfo} type={"projects"} />
        <Page itemInfo={itemInfo} type={"skills"} />
        <Page itemInfo={itemInfo} type={"experience"} />        
        <Page itemInfo={itemInfo} type={"chatbox"} />
      </main>
    </>
  );
}
export default ItemList;
