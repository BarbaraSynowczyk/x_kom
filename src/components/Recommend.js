// import "./Recommend.css";

export default function Recommend(props) {
  return (
    <div className="row">
      <div className="col p-2">
        <p className="d-inline text-dark px-1 py-1 rounded bg-light">
          {props.comment}
        </p>
      </div>
      {/* <div className="col ">
        <Emoji/>

      </div> */}
    </div>
  );
}
