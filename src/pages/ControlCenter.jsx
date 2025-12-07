import { useState } from "react";
import RfpInbox from "../components/RfpInbox";
import MasterAgentChat from "../components/MasterAgentChat";
import AgentLogs from "../components/AgentLogs";
import RfpSummary from "../components/RfpSummary";
import HitlApproval from "../components/HitlApproval";
import ProposalPreview from "../components/ProposalPreview";

function ControlCenter() {
  const [selectedRfp, setSelectedRfp] = useState(null);
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [proposal, setProposal] = useState("");

  // ✅ FAKE SALES AGENT OUTPUT (RFP INBOX)
  const rfps = [
    { id: 1, title: "ABC Retail RFP", status: "new" },
    { id: 2, title: "City Mall Paint Tender", status: "new" },
    { id: 3, title: "Metro Infra Procurement", status: "new" },
  ];

  // ✅ FAKE AGENT PIPELINE SIMULATION
  const startProcessing = (rfp) => {
    setSelectedRfp(rfp);
    setSummary(null);
    setProposal("");

    const fakeLogs = [
      { agent: "Sales Agent", status: "Running" },
      { agent: "Technical Agent", status: "Pending" },
      { agent: "Pricing Agent", status: "Pending" },
      { agent: "Proposal Agent", status: "Pending" },
    ];
    setLogs(fakeLogs);

    setTimeout(() => {
      fakeLogs[0].status = "Completed";
      fakeLogs[1].status = "Running";
      setLogs([...fakeLogs]);
    }, 1500);

    setTimeout(() => {
      fakeLogs[1].status = "Completed";
      fakeLogs[2].status = "Running";
      setLogs([...fakeLogs]);
    }, 3000);

    setTimeout(() => {
      fakeLogs[2].status = "Completed";
      fakeLogs[3].status = "Running";
      setLogs([...fakeLogs]);
    }, 4500);

    setTimeout(() => {
      fakeLogs[3].status = "Completed";
      setLogs([...fakeLogs]);

      setSummary({
        client: rfp.title,
        objectives: [
          "Bulk paint procurement",
          "Cost optimization",
          "Fast delivery timeline",
        ],
      });
    }, 6000);
  };

  // ✅ HITL APPROVAL → FAKE PROPOSAL GENERATION
  const approveProposal = () => {
    setProposal(`
      <h2>Final Proposal for ${summary.client}</h2>
      <p><b>Objectives:</b></p>
      <ul>
        <li>${summary.objectives[0]}</li>
        <li>${summary.objectives[1]}</li>
        <li>${summary.objectives[2]}</li>
      </ul>
      <table border="1" cellpadding="8">
        <tr>
          <th>SKU</th><th>Product</th><th>Qty</th><th>Price</th>
        </tr>
        <tr>
          <td>PNT-101</td><td>Exterior Paint</td><td>200</td><td>₹5,00,000</td>
        </tr>
        <tr>
          <td>PRM-202</td><td>Interior Primer</td><td>150</td><td>₹2,70,000</td>
        </tr>
      </table>
      <h3>Total: ₹7,70,000</h3>
    `);
  };

  return (
    <div className="layout">
      <div className="left-panel">
        <RfpInbox rfps={rfps} onSelect={startProcessing} />
        <MasterAgentChat />
      </div>

      <div className="right-panel">
        <AgentLogs logs={logs} />
        <RfpSummary summary={summary} />
        {summary && <HitlApproval onApprove={approveProposal} />}
        <ProposalPreview html={proposal} />
      </div>
    </div>
  );
}

export default ControlCenter;
