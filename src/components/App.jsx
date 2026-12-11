import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

useEffect(() => {
  fetch("http://localhost:3001/toys")
    .then((r) => r.json())
    .then((data) => setToys(data));
}, []);

function handleAddToy(newToy) {
  fetch("http://localhost:3001/toys", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...newToy, likes: 0 }),
  })
    .then((r) => r.json())
    .then((createdToy) => setToys([...toys, createdToy]));
}

function handleDonateToy(id) {
  fetch(`http://localhost:3001/toys/${id}`, { method: "DELETE" })
    .then(() => {
      setToys(toys.filter((toy) => toy.id !== id));
    });
}

function handleLikeToy(toy) {
  fetch(`http://localhost:3001/toys/${toy.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ likes: toy.likes + 1 }),
  })
    .then((r) => r.json())
    .then((updatedToy) => {
      setToys(toys.map((t) => (t.id === updatedToy.id ? updatedToy : t)));
    });
}

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} onDonate={handleDonateToy} onLike={handleLikeToy} />
    </>
  );
}

export default App;
