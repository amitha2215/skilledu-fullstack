// client/src/utils/api.js
import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5000/api" });

// AUTH
export const register = (data) => API.post("/auth/register", data);
export const login = (data) => API.post("/auth/login", data);

// PROFILE
export const updateProfile = (data, token) =>
  API.put("/auth/update-profile", data, { headers: { Authorization: `Bearer ${token}` } });

export const getMyProfile = (token) =>
  API.get("/auth/me", { headers: { Authorization: `Bearer ${token}` } }).catch(()=>null); // optional

// INTERNSHIPS
export const getInternships = () => API.get("/internships").then(r => r.data);
export const getInternshipById = (id) => API.get(`/internships/${id}`).then(r => r.data);

// APPLICATIONS
// apply: passes internship id; token is required
export const applyToInternship = (id, token) =>
  API.post(`/applications/apply/${id}`, {}, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.data);
export const getMyApplications = (token) =>
  API.get("/applications/my", { headers: { Authorization: `Bearer ${token}` } }).then(r => r.data);
