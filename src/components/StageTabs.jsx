import "./StageTabs.css";

const stages = [
  "Inquiry Received",
  "Lead Acknowledgment",
  "Product Sourcing",
  "Price Shared",
  "Quotation Shared",
  "Follow Up",
  "Victory Stage",
];

export default function StageTabs({ active = 0 }) {
  return (
    <div className="stage-tabs">
      {stages.map((stage, i) => (
        <div
          key={i}
          className={`stage-tab ${i === active ? "active" : ""}`}
        >
          {stage}
        </div>
      ))}
    </div>
  );
}
