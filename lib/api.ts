import axios, { AxiosResponse } from "axios";
import { AuthPayload, ChatResponse, HistoryItem } from "../types";

export const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

export const AuthAPI = {
  login: (data: AuthPayload): Promise<AxiosResponse<void>> =>
    api.post("/auth/login", data),

  signup: (data: AuthPayload): Promise<AxiosResponse<void>> =>
    api.post("/auth/register", data),
};

export const ChatAPI = {
  query: (query: string): Promise<AxiosResponse<ChatResponse>> =>
    api.post("/chat", { query }),

  history: (): Promise<AxiosResponse<HistoryItem[]>> =>
    api.get("/history"),
};

export const FileAPI = {
  upload: (file: File): Promise<AxiosResponse<void>> => {
    const fd = new FormData();
    fd.append("file", file);
    return api.post("/upload", fd);
  },
};
