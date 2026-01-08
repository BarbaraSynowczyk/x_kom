import Information from "./Information";
import "./Data.css";

function Data(props) {
  return (
    <div
      className="
  mb-3"
    >
      <h2 className="text-dark f-s-4 f-w-normal w-100 m-b-2 m-t-2 ln-1">
        {props.name}
      </h2>

      <Information
        name={props.name}
        ranking={props.ranking}
        system={props.system}
        processor={props.processor}
        graphic={props.graphic}
        storage={props.storage}
      />
    </div>
  );
}

export default Data;
