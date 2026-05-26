import React from "react";
import { navLink } from "../Constants";

function Navbar() {
  return (
    <header>
      <nav>
        <img src="logo.svg" alt="Apple" />
        <ul>
          {navLink.map(({ lable }) => (
            <li key={lable}>
              <a href={lable}>{lable}</a>
            </li>
          ))}
        </ul>
        <div className="flex-center gap-3 ">
          <button><img src="search.svg" alt="search" /></button>
          <button><img src="cart.svg" alt="cart" /></button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
