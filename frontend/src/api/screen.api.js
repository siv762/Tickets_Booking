import API from "./axios";

export const getScreens = () =>
  API.get("/screens");

export const createScreen = (data) =>
  API.post("/screens", data);
