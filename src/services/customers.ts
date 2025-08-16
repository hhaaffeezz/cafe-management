import axios from "axios";

export interface CustomerFormInputs {
  name: string;
  email: string;
  phone: string;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/customers`;

export const createCustomer = async (data: CustomerFormInputs) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const getCustomers = async (): Promise<Customer[]> => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getCustomerById = async (id: string): Promise<Customer> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};

export const updateCustomer = async (data: CustomerFormInputs, id: string) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteCustomer = async (id: string) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
