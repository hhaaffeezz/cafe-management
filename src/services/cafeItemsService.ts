import axios from "axios";

export interface CafeItemFormInputs {
  name: string;
  description?: string;
  price: number | null;
  category?: string;
  inStock: boolean;
  quantity?: number | null;
}

export interface CafeItem {
  _id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  inStock: boolean;
  quantity: number | null;
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/cafe-items`;

export const createCafeItem = async (data: CafeItemFormInputs) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const getCafeItems = async (): Promise<CafeItem[]> => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getCafeItemById = async (id: string): Promise<CafeItem> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};

export const updateCafeItem = async (data: CafeItemFormInputs, id: string) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteCafeItem = async (id: string) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
