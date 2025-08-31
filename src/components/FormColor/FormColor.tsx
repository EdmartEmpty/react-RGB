import { useState } from "react";

import "./FormColor.css";

interface rgb {
  r: number;
  g: number;
  b: number;
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export default function FormColor() {
  const [state, setState] = useState<string>("");

  function onHardTouch(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.value.length === 7) {
      let result: string;
      const answer: rgb | null = hexToRgb(event.target.value);
      if (answer) {
        result = `rgb(${answer?.r}, ${answer?.g}, ${answer?.b} )`;
        document.body.style.backgroundColor = result;
      } else {
        result = "Ошибка";
        document.body.style.backgroundColor = "";
      }
      setState(result);
    }
  }

  return (
    <form className="form_pos">
      <input
        maxLength={7}
        className="input_hex"
        type="text"
        onChange={onHardTouch}
      />
      <div className="answer">{state}</div>
    </form>
  );
}
