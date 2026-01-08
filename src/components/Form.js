import { useState } from "react";
import starFill from "./images/star-fill.svg";
import storageIcon from "./images/sd-card-fill.svg";
import dollar from "./images/dollar.svg";
import "./Filter.css";

export default function Form({ onAddComputer }) {
  const [name, setName] = useState("");
  const [ranking, setRanking] = useState(0);
  const [system, setSystem] = useState("");
  const [processor, setProcessor] = useState("");
  const [storage, setStorage] = useState("");
  const [graphic, setGraphic] = useState("");
  const [price, setPrice] = useState("");
  const [picture, setPicture] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newComputer = {
      name,
      system,
      processor,
      graphic,
      storage,
      price: Number(price),
      on_stock: true,
      comment: "Nowy produkt",
      ranking: Number(ranking),
      picture,
    };

    onAddComputer(newComputer);
    setName("");
    setRanking(0);
    setSystem("");
    setProcessor("");
    setStorage("");
    setGraphic("");
    setPicture(null);
    setPrice("");
  };

  const handleFile = (e) => {
  const file = e.target.files[0];
  const url = URL.createObjectURL(file);
  setPicture(url);
  };


  return (
    <form className="rounded-4 p-4 m-4 bg-light" onSubmit={handleSubmit}>
      <h4 className="fs-5 fw-medium mb-4">Dodaj nowy komputer</h4>

      <div className="row mb-3">
        <div className="col-6">
          <label htmlFor="nameInput" className="form-label">
            Nazwa
          </label>
          <input
            id="nameInput"
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="col-6">
          <label htmlFor="rankingInput" className="form-label">
            Ranking <img src={starFill} alt="rank" />
          </label>
          <input
            id="rankingInput"
            type="number"
            className="form-control"
            value={ranking}
            onChange={(e) => setRanking(e.target.value)}
            min="0"
            max="6"
            required
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-6">
          <label htmlFor="systemInput" className="form-label">
            System
          </label>
          <input
            id="systemInput"
            type="text"
            className="form-control"
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            required
          />
        </div>
        <div className="col-6">
          <label htmlFor="processorInput" className="form-label">
            Procesor
          </label>
          <input
            id="processorInput"
            type="text"
            className="form-control"
            value={processor}
            onChange={(e) => setProcessor(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-6">
          <label htmlFor="storageInput" className="form-label">
            Pamięć RAM <img src={storageIcon} alt="storage" />
          </label>
          <input
            id="storageInput"
            type="text"
            className="form-control"
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
            required
          />
        </div>
        <div className="col-6">
          <label htmlFor="graphicInput" className="form-label">
            Grafika
          </label>
          <input
            id="graphicInput"
            type="text"
            className="form-control"
            value={graphic}
            onChange={(e) => setGraphic(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="row align-items-end">
        <div className="col-4">
          <label htmlFor="priceInput" className="form-label">
            Cena{" "}
            <img
              src={dollar}
              alt="price"
              style={{ width: "16px", height: "16px" }}
            />
          </label>
          <input
            min="1"
        
            id="priceInput"
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div className="col-4">
          <label htmlFor="pictureInput" className="form-label">
            Zdjęcie
          </label>
          <input
            id="pictureInput"
            type="file"
            className="form-control"
            // value={picture}
            onChange={handleFile}
            required
          />
        </div>
        <div className="col-2 offset-2">
          <button type="submit" className="btn btn-primary w-100">
            Dodaj
          </button>
        </div>
      </div>
    </form>
  );
}
