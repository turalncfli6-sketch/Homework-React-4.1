import React, { useState } from "react";
import "./App.css";

const initialCars = [
  {
    id: 1,
    model: "Civic",
    vendor: "Honda",
    price: 25000,
    imageUrl: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    model: "Corolla",
    vendor: "Toyota",
    price: 22000,
    imageUrl: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=400&auto=format&fit=crop&q=60"
  }
];

function App() {
  const [cars, setCars] = useState(initialCars);
  const [selectedId, setSelectedId] = useState(null);
  const [priceSort, setPriceSort] = useState("highToLow");
  const [nameSort, setNameSort] = useState("az");
  const [form, setForm] = useState({
    model: "",
    vendor: "",
    price: "",
    imageUrl: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSortPrice = () => {
    const nextOrder = priceSort === "highToLow" ? "lowToHigh" : "highToLow";
    setPriceSort(nextOrder);
    const sorted = [...cars].sort((a, b) =>
      nextOrder === "highToLow" ? b.price - a.price : a.price - b.price
    );
    setCars(sorted);
  };

  const handleSortName = () => {
    const nextOrder = nameSort === "az" ? "za" : "az";
    setNameSort(nextOrder);
    const sorted = [...cars].sort((a, b) =>
      nextOrder === "az"
        ? a.model.localeCompare(b.model)
        : b.model.localeCompare(a.model)
    );
    setCars(sorted);
  };

  const handleSelectCar = (car) => {
    setSelectedId(car.id);
    setForm({
      model: car.model,
      vendor: car.vendor,
      price: car.price,
      imageUrl: car.imageUrl
    });
  };

  const handleAdd = () => {
    if (!form.model || !form.vendor || !form.price || !form.imageUrl) return;
    const newCar = {
      id: Date.now(),
      model: form.model,
      vendor: form.vendor,
      price: Number(form.price),
      imageUrl: form.imageUrl
    };
    setCars([...cars, newCar]);
    setForm({ model: "", vendor: "", price: "", imageUrl: "" });
    setSelectedId(null);
  };

  const handleUpdate = () => {
    if (selectedId === null) return;
    const updatedCars = cars.map((car) =>
      car.id === selectedId
        ? {
            ...car,
            model: form.model,
            vendor: form.vendor,
            price: Number(form.price),
            imageUrl: form.imageUrl
          }
        : car
    );
    setCars(updatedCars);
    setForm({ model: "", vendor: "", price: "", imageUrl: "" });
    setSelectedId(null);
  };

  return (
    <div className="page">
      <div className="main-container">
        <div className="left-panel">
          <div className="sort-buttons">
            <button className="sort-btn" onClick={handleSortPrice}>
              {priceSort === "highToLow" ? "Higher To Lower" : "Lower To Higher"}
            </button>
            <button className="sort-btn" onClick={handleSortName}>
              {nameSort === "az" ? "A-Z" : "Z-A"}
            </button>
          </div>

          <div className="cards-list">
            {cars.map((car) => (
              <div
                key={car.id}
                className={`car-card ${selectedId === car.id ? "selected" : ""}`}
                onClick={() => handleSelectCar(car)}
              >
                <div className="image-box">
                  <img src={car.imageUrl} alt={car.model} />
                </div>
                <div className="car-info">
                  <p>{car.model}</p>
                  <p>{car.vendor}</p>
                  <p>${car.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="right-panel">
          <div className="form-group">
            <label>model</label>
            <input
              type="text"
              name="model"
              value={form.model}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>vendor</label>
            <input
              type="text"
              name="vendor"
              value={form.vendor}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>price</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>imageUrl</label>
            <input
              type="text"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleInputChange}
            />
          </div>

          <div className="action-buttons">
            <button className="action-btn" onClick={handleAdd}>
              ADD
            </button>
            <button className="action-btn" onClick={handleUpdate}>
              UPDATE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;