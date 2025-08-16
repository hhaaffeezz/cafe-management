import axios from "axios";

export interface BarGameFormInputs {
  name: string;
  description?: string;
  pricePerHour?: number | null;
  available: boolean;
}

export interface BarGame {
  _id: string;
  name: string;
  description: string;
  pricePerHour: number | null;
  available: boolean;
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/bar-games`;

export const createBarGame = async (data: BarGameFormInputs) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const getBarGames = async (): Promise<BarGame[]> => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getBarGameById = async (id: string): Promise<BarGame> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};


export const updateBarGame = async (data: BarGameFormInputs, id: string) => {
  const res = await axios.put(`${API_URL}/${id}`, data); // ✅ fixed
  return res.data;
};



export const deleteBarGame = async (id: string) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

