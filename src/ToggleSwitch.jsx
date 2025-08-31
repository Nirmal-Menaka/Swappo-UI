import React, { useState } from "react";

const ToggleSwitch = ({ id = "switch", onChange }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = () => {
    setIsChecked(!isChecked);
    if (onChange) onChange(!isChecked);
  };

  return (
    <div className="toggle-switch-container">
      <input
        type="checkbox"
        id={id}
        className="toggle-switch"
        checked={isChecked}
        onChange={handleToggle}
      />
      <label htmlFor={id} className="toggle-switch-label">
        Toggle
      </label>

      <style jsx>{`
        :root {
          --switch-width: 200px;
          --switch-height: 100px;
          --knob-size: 90px;
          --knob-offset: 5px;
          --active-color: #bada55;
          --inactive-color: grey;
        }

        .toggle-switch-container input[type="checkbox"] {
          height: 0;
          width: 0;
          visibility: hidden;
        }

        .toggle-switch-container label {
          cursor: pointer;
          text-indent: -9999px;
          width: var(--switch-width);
          height: var(--switch-height);
          background: var(--inactive-color);
          display: block;
          border-radius: 100px;
          position: relative;
        }

        .toggle-switch-container label:after {
          content: "";
          position: absolute;
          top: var(--knob-offset);
          left: var(--knob-offset);
          width: var(--knob-size);
          height: var(--knob-size);
          background: #fff;
          border-radius: 50%;
          transition: 0.3s;
        }

        .toggle-switch-container input:checked + label {
          background: var(--active-color);
        }

        .toggle-switch-container input:checked + label:after {
          left: calc(100% - var(--knob-offset));
          transform: translateX(-100%);
        }

        .toggle-switch-container label:active:after {
          width: calc(var(--knob-size) + 10px);
        }
      `}</style>
    </div>
  );
};

export default ToggleSwitch;
