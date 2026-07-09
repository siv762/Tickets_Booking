import API from "./axios";

export const getShows = () =>
  API.get("/shows");

export const createShow = (data) =>
  API.post("/shows", data);
