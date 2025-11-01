import axios from "axios";
import { Entry } from "../types";

const API_URL = "http://localhost:4000/api/entries";

export const getEntries = async (): Promise<Entry[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createEntry = async (entry: Entry): Promise<Entry> => {
  const res = await axios.post(API_URL, entry);
  return res.data;
};
