import { useState } from "react";
import "./App.css";
import Scene from "./components/Scene";

const COLORS = {
  Blue: "#1e4cff",
  Black: "#0a0a0a",
  White: "#f5f5f5",
  Gray: "#7a7a7a",
};

export default function App() {
  const [bodyColor, setBodyColor] = useState(COLORS.Blue);
  const [wing, setWing] = useState(null);
  const [aero, setAero] = useState(false);

  const WINGS = {
    None: null,
    GT: "gt",
    Ducktail: "ducktail",
    Stock: "stock",
  };

  return (
    <>
      <Scene bodyColor={bodyColor} wing={wing} aero={aero} />

      <div className="ui">
        <h3>Body Color</h3>
        {Object.entries(COLORS).map(([name, value]) => (
          <button
            key={name}
            onClick={() => setBodyColor(value)}
            className={bodyColor === value ? "active" : ""}
          >
            {name}
          </button>
        ))}
        <h3>Wing</h3>
        {Object.entries(WINGS).map(([name, value]) => (
          <button
            key={name}
            onClick={() => setWing(value)}
            className={wing === value ? "active" : ""}
          >
            {name}
          </button>
        ))}
        <h3>Aero Kit</h3>
        <button
          onClick={() => setAero(false)}
          className={!aero ? "active" : ""}
        >
          Stock
        </button>

        <button onClick={() => setAero(true)} className={aero ? "active" : ""}>
          Aero
        </button>
      </div>
    </>
  );
}
