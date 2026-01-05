import { useState } from "react";
import Controls from "./components/Controls";
import Scene from "./components/Scene";

export default function App() {
  const [color, setColor] = useState("#1f4ed8");

  return (
    <>
      <Scene color={color} />
      <Controls setColor={setColor} currentColor={color} />
    </>
  );
}
