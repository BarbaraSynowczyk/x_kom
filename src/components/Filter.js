import { useState } from "react";
import "./Filter.css";
import tag from "./images/tag-fill.svg";
import storage from "./images/sd-card-fill.svg";

export default function Filter({ onFilter, items }) {
  const storages = [...new Set(items.map((item) => item.storage))];

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [hideUnavailable, setHideUnavailable] = useState(false);
  const [memory, setMemory] = useState("");

  const handleClick = () => {
    onFilter({
      minPrice: minPrice ? Number(minPrice) : null,
      maxPrice: maxPrice ? Number(maxPrice) : null,
      hideUnavailable,
      memory,
    });
  };

  return (
    <form className="rounded-4 p-3 m-4 bg-light">
      <div className="row g-2 mb-3 align-items-center">
        <h4 className="fs-6 fw-medium">
          Cena <img src={tag} alt="tag" />
        </h4>
        <div className="col-3">
          <input
            type="number"
            className="form-control"
            placeholder="od"
            value={minPrice}
            min = {1}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>
        <div className="col-1 text-center">-</div>
        <div className="col-3">
          <input
            type="number"
            className="form-control"
            placeholder="do"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
      <div className="row g-2 mb-3 align-items-center">
        <h4 className="fs-6 fw-medium">Dostępność</h4>
        <div className="col-auto">
          <input
            type="checkbox"
            id="hideUnavailable"
            checked={hideUnavailable}
            onChange={() => setHideUnavailable(!hideUnavailable)}
          />
        </div>
        <div className="col">
          <label htmlFor="hideUnavailable">Ukryj chwilowo niedostępne</label>
        </div>
      </div>
      <div className="row g-2 mb-3 align-items-center">
        <h4 className="fs-6 fw-medium">
          Pamięć <img src={storage} alt="mem" />
        </h4>
        <div className="col-3">
          <select
            className="form-select"
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
          >
            <option value="">Dowolna</option>
            {storages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="col-9">
          <button
            type="button"
            className="btn btn-primary fw-medium"
            onClick={handleClick}
          >
            Potwierdź
          </button>
        </div>
      </div>
    </form>
  );
}
