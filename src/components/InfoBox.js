import Data from "./Data";
import PriceCart from "./PriceCart";
import "./InfoBox.css";

function InfoBox(props) {
  return (
    <div className="info_ pt-2 pb-2 mx-2">
      <Data
        name={props.name}
        ranking={props.ranking}
        system={props.system}
        processor={props.processor}
        graphic={props.graphic}
        storage={props.storage}
      />
      <PriceCart price={props.price} />
    </div>
  );
}
export default InfoBox;
