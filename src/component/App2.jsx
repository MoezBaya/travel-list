import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "Charger", quantity: 1, packed: false },
// ];

export default function App2() {
  const [items, setItems] = useState([]);

  function addItem(item) {
    setItems((items) => [...items, item]);
  }

  const handleDeleteIeme = function (itemId) {
    console.log("delete", itemId);
    setItems((items) => items.filter((item) => item.id !== itemId));
  };

  const ChangerPacked = function (itemId) {
    setItems((items) =>
      items.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item
      )
    );
  };

  function deleteAllItem() {
    setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={addItem} />
      <PackingList
        items={items}
        handleDeleteIteme={handleDeleteIeme}
        togglePacked={ChangerPacked}
        deleteAllItem={deleteAllItem}
      />
      <Stats items={items} />
    </div>
  );
}
