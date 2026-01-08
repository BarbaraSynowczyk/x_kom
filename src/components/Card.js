import "./Card.css";

function Card(props) {
  const classes =
    "card " +
    props.className +
    "mx-auto px-4 py-3 my-2 w-75 rounded-4 border-light border-2 ";

  return <div className={classes}>{props.children}</div>;
}

export default Card;
