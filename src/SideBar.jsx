import React from "react";
import { IoCloseOutline } from "react-icons/io5";

function SideBar({ onClick, onSelect, onReset, active }) {
  return (
    <div className="overlay">
      <div className="sideBar">
        <div className="setters">
          <button className="reset" onClick={onReset}>
            Reset
          </button>
          <IoCloseOutline className="close" onClick={onClick} />
        </div>
        <hr className="linear" />
        <div className="role">
          <h1>Role</h1>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Frontend"
              id=""
              onClick={onSelect}
              checked={active === "Frontend"}
            />
            Frontend
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Fullstack"
              id=""
              onClick={onSelect}
              checked={active === "Fullstack"}
            />
            FullStack
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Backend"
              id=""
              onClick={onSelect}
              checked={active === "Backend"}
            />
            Backend
          </div>
        </div>

        <div className="level">
          <h1>Level</h1>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Junior"
              id=""
              onClick={onSelect}
              checked={active === "Junior"}
            />
            Junior
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Midweight"
              id=""
              onClick={onSelect}
              checked={active === "Midweight"}
            />
            Midweight
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Senior"
              id=""
              onClick={onSelect}
              checked={active === "Senior"}
            />
            Senior
          </div>
        </div>

        <div className="languages">
          <h1>Languages</h1>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="HTML"
              id=""
              onClick={onSelect}
              checked={active === "HTML"}
            />
            Html
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="CSS"
              id=""
              onClick={onSelect}
              checked={active === "CSS"}
            />
            Css
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="JavaScript"
              id=""
              onClick={onSelect}
              checked={active === "JavaScript"}
            />
            JavaScript
          </div>
          <div className="checkContainer">
            <input
              type="checkbox"
              name="Python"
              id=""
              onClick={onSelect}
              checked={active === "Python"}
            />
            Python
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideBar;
