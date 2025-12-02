import axios from "axios";

export const api = axios.create({
  baseURL: "https://nightcode.pro/api/v1",
  timeout: 200,
  headers: { "Content-Type": "application/json" },
});
