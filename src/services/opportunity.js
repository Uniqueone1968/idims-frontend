import API from "../api/api";

export const getOpportunities = async () => {
  const { data } = await API.get("/opportunities");
  return data;
};

export const getDecisionMaker = async () => {
  const { data } = await API.get("/opportunities/${id}/decision-makers");
  return data;
};

export const getOpportunity = async (id) => {
  const { data } = await API.get(`/opportunities/${id}`);
  return data;
};
