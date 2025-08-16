"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCustomers, deleteCustomer } from "../../services/customers";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Edit, Trash2, PlusCircle } from "lucide-react";

export default function CustomersList() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCustomer,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["customers"] }),
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p className="text-center text-gray-500">Loading customers...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load customers</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
          <User size={40} className="text-yellow-300" /> Customers
        </h1>
        <Link
          href="/customers/add"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl shadow-lg transition"
        >
          <PlusCircle size={20} /> Add Customer
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((cust) => (
          <div
            key={cust._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="p-5 space-y-2">
              <h2 className="text-2xl font-bold text-gray-800">{cust.name}</h2>
              <p className="text-gray-600 text-sm"><strong>Email:</strong> {cust.email}</p>
              <p className="text-gray-600 text-sm"><strong>Phone:</strong> {cust.phone}</p>
            </div>
            <div className="flex justify-between p-4 border-t bg-gray-50">
              <button
                onClick={() => router.push(`/customers/${cust._id}/edit`)}
                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                <Edit size={16} /> Edit
              </button>
              <button
                onClick={() => handleDelete(cust._id)}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
