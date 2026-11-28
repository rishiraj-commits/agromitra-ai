
import { useState } from "react";
import "./BaseDashboard.css";

const farmerTools = [
  {
    icon: "🌾",
    title: "Crop Planner",
    description: "Plan crops and farming activities.",
  },
  {
    icon: "🦠",
    title: "Crop Doctor",
    description: "Check crop problems and plant diseases.",
  },
  {
    icon: "📖",
    title: "Crop History",
    description: "View previous farming activities.",
  },
  {
    icon: "💰",
    title: "Mandi Prices",
    description: "Explore crop market information.",
  },
  {
    icon: "🤖",
    title: "AI Assistant",
    description: "Ask farming-related questions.",
  },
];

const shopTools = [
  {
    icon: "📦",
    title: "Inventory",
    description: "Manage crop medicine stock.",
  },
  {
    icon: "🏪",
    title: "Shop Profile",
    description: "Manage your shop information.",
  },
  {
    icon: "🧾",
    title: "Stock Records",
    description: "View medicine stock activity.",
  },
  {
    icon: "📍",
    title: "Block-wise Medicines",
    description: "Organize medicines by block.",
  },
];

export default function BaseDashboard({ onNavigate }) {
  const [role, setRole] = useState("farmer");

  const tools = role === "farmer" ? farmerTools : shopTools;

  return (
    <div className="base-dashboard">
      <div className="base-hero">
        <div>
          <p className="base-eyebrow">AGROMITRA AI</p>
          <h1>
            {role === "farmer"
              ? "👨‍🌾 Farmer Dashboard"
              : "🏪 Shopkeeper Dashboard"}
          </h1>
          <p>
            {role === "farmer"
              ? "Your farming tools in one place."
              : "Manage your agricultural medicine shop."}
          </p>
        </div>
      </div>

      <div className="base-role-switch">
        <button
          className={role === "farmer" ? "selected" : ""}
          onClick={() => setRole("farmer")}
        >
          👨‍🌾 Farmer
        </button>

        <button
          className={role === "shopkeeper" ? "selected" : ""}
          onClick={() => setRole("shopkeeper")}
        >
          🏪 Shopkeeper
        </button>
      </div>

      <h2 className="base-section-title">
        {role === "farmer" ? "Farmer Tools" : "Shop Management"}
      </h2>

      <div className="base-tool-grid">
        {tools.map((tool) => (
          <button
            className="base-tool-card"
            key={tool.title}
            onClick={() => onNavigate?.(tool.title)}
          >
            <span>{tool.icon}</span>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
            <small>Open →</small>
          </button>
        ))}
      </div>

      <div className="base-footer">
        🌱 AgroMitra AI — Smart Farming for Everyone
      </div>
    </div>
  );
}
