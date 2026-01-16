import { useState } from "react";
import "./App.css";
import Scene from "./components/Scene";
import { CARS } from "./config/cars";

const COLORS = {
  Blue: "#1e4cff",
  Black: "#0a0a0a",
  White: "#f5f5f5",
  Gray: "#7a7a7a",
};

export default function App() {
  const [carKey, setCarKey] = useState("brz");
  const [bodyColor, setBodyColor] = useState(COLORS.Blue);
  const [wing, setWing] = useState(null);
  const [aero, setAero] = useState(false);

  const car = CARS[carKey];

  return (
    <>
      <Scene car={car} bodyColor={bodyColor} wing={wing} aero={aero} />

      <div className="ui">
        <h3>Car</h3>
        {Object.entries(CARS).map(([key, c]) => (
          <button
            key={key}
            onClick={() => {
              setCarKey(key);
              setWing(null);
              setAero(false);
            }}
            className={carKey === key ? "active" : ""}
          >
            {c.name}
          </button>
        ))}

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
        <button onClick={() => setWing(null)}>None</button>
        {car.accessories?.wing &&
          Object.keys(car.accessories.wing).map((w) => (
            <button
              key={w}
              onClick={() => setWing(w)}
              className={wing === w ? "active" : ""}
            >
              {w}
            </button>
          ))}

        <h3>Aero Kit</h3>
        <button
          onClick={() => setAero(false)}
          className={!aero ? "active" : ""}
        >
          Stock
        </button>

        <button
          onClick={() => setAero(true)}
          disabled={!car.accessories?.aero}
          className={aero ? "active" : ""}
        >
          Aero
        </button>
      </div>
    </>
  );
}
