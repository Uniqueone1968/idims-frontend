import { useEffect, useState } from "react";
import { getOpportunities } from "../services/opportunity";
import StageTabs from "../components/StageTabs";
import OpportunityCard from "../components/OpportunityCard";
import TaskManager from "../components/TaskManager";
import "./Dashboard.css";

export default function Dashboard() {
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    getOpportunities().then(setOpportunities);
  }, []);

  return (
    <div className="dashboard">
      <StageTabs active={0} />
      <div className="dashboard-grid">
        <div>
          {opportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
        <TaskManager />
      </div>
    </div>
  );
}
