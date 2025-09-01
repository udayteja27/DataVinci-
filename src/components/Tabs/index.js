import React, { useState } from "react";
import "./index.css";

export default function Tabs() {
  const [active, setActive] = useState("nutrition");

  return (
    <section className="tabs">
      <div className="tab-buttons">
        <button onClick={() => setActive("nutrition")} className={active === "nutrition" ? "active" : ""}>Nutrition</button>
        <button onClick={() => setActive("ingredients")} className={active === "ingredients" ? "active" : ""}>Ingredients</button>
      </div>

      <div className="tab-content">
        {active === "nutrition" && (
          <ul>
            <li>Calories: 60 kcal</li>
            <li>Sugars: 16g</li>
            <li>Carbohydrates: 17g</li>
          </ul>
        )}
        {active === "ingredients" && (
          <p>100% Pure New Zealand Manuka Honey</p>
        )}
      </div>
    </section>
  );
}