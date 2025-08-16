import axios from "axios";

export interface MembershipFormInputs {
  name: string;
  description?: string;
  duration: number | null;
  price: number | null;
  active: boolean;
}

export interface Membership {
  _id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  active: boolean;
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/memberships`;

export const createMembership = async (data: MembershipFormInputs) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const getMemberships = async (): Promise<Membership[]> => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getMembershipById = async (id: string): Promise<Membership> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};

export const updateMembership = async (data: MembershipFormInputs, id: string) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteMembership = async (id: string) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
