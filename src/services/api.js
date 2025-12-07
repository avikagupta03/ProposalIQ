import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 30000,
});

// RFPs
export const fetchRfps = () => API.get("/rfp/list");
export const analyzeRfp = (rfp_id) => API.post(`/rfp/${rfp_id}/analyze`);
export const getRfpStatus = (rfp_id) => API.get(`/rfp/${rfp_id}/status`);
export const generateProposal = (rfp_id) =>
  API.post(`/rfp/generate_proposal?rfp_id=${rfp_id}`);
export const getFinalProposal = (rfp_id) => API.get(`/rfp/${rfp_id}/proposal`);

// Agent Chat
export const executeAgent = (payload) => API.post("/agent/execute", payload);

export default API;
