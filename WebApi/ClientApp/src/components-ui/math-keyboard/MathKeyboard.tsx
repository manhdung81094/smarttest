import React, { useEffect, useRef } from "react";
import "mathlive";
import "mathlive/static.css";
import type { MathfieldElement } from "mathlive";

const MathKeyboard: React.FC = () => {
  const mathfieldRef = useRef<MathfieldElement | null>(null);

  useEffect(() => {
    const el = document.getElementById("mf") as MathfieldElement;
    mathfieldRef.current = el;
  }, []);

  return (
    <div>
      <math-field
        id="mf"
        virtual-keyboard-mode="onfocus"
        style={{ fontSize: 20, minWidth: "100%" }}
      ></math-field>

      <button
        type="button"
        onClick={() =>
          mathfieldRef.current?.executeCommand("showVirtualKeyboard")
        }
      >
        Hiện bàn phím
      </button>
      <button
        type="button"
        onClick={() =>
          mathfieldRef.current?.executeCommand("hideVirtualKeyboard")
        }
      >
        Ẩn bàn phím
      </button>
    </div>
  );
};

export default MathKeyboard;
