import Card from "./Card";
// import "./Box.css";
import Recommend from "./Recommend";
import Emoji from "./Emoji";
import InfoBox from "./InfoBox";

function container(item) {
  return (
    <Card key={item.name}>
      <Recommend comment={item.comment} />
      <Emoji />
      <img
        className={
          item.on_stock === false ? "opacity-50 h-50 mx-auto" : "h-50 mx-auto"
        }
        // src={`/data/${item.name}.jpg`}
        src={item.picture}
        alt={item.name}
      />
      <InfoBox
        name={item.name}
        ranking={item.ranking}
        system={item.system}
        processor={item.processor}
        graphic={item.graphic}
        storage={item.storage}
        price={item.price}
      />
    </Card>
  );
}

function Box(props) {
  return (
    <div className="container">
      <div className="d-flex flex-wrap justify-content-center gap-3 rounded-3">
        {props.items.map(container)}
      </div>
    </div>
  );
}

export default Box;
