import "./Information.css";

function Star() {
  return (
    <svg
      id="star"
      height={15}
      xmlns="http://www.w3.org/2000/svg"
      fill="#D69A00"
      viewBox="0 0 24 24"
      strokeWidth={1}
      stroke="#D69A00"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
      />
    </svg>
  );
}

function Stars(props) {
  let stars = [];
  for (let i = 0; i < props.ranking; i++) {
    stars.push(<Star key={i} />);
  }

  return (
    <div className="d-flex justify-content-start align-items-center gap-2">
      {stars}
      <p className="f-s-3 mb-0 text-secondary">({props.ranking})</p>
    </div>
  );
}

function Information(props) {
  return (
    <div>
      <Stars ranking={props.ranking} />
      <p className="mb-2">System: {props.system}</p>
      <p className="mb-2">Procesor: {props.processor}</p>
      <p className="mb-2 ">Grafika: {props.graphic}</p>
      <p className="mb-2">Pamięć RAM: {props.storage}</p>
    </div>
  );
}

export default Information;
