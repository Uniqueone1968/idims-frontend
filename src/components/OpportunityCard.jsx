import "./OpportunityCard.css";

export default function OpportunityCard({ opportunity }) {
  return (
    <div className="opportunity-card">
      <h6>Opportunity Details</h6>
      <p><b>ID:</b> {opportunity.id}</p>
      <p><b>Date:</b> {opportunity.buying_plan}</p>
      <p><b>Customer:</b> {opportunity.product_name}</p>
      <p><b>Order Value:</b> {opportunity.order_value || "Not yet given"}</p>

      <h6>Purchase Decision Maker</h6>
      <p><b>Name:</b> {opportunity.decision_maker_name}</p>
      <p><b>Mobile:</b> {opportunity.decision_maker_mobile}</p>
      <p><b>Email:</b> {opportunity.decision_maker_email}</p>

      <button className="btn btn-primary">Save</button>
    </div>
  );
}
