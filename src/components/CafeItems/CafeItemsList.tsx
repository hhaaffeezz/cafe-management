"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCafeItems, deleteCafeItem } from "@/services/cafeItemsService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, Pencil, PlusCircle, FileText, DollarSign, CheckCircle2, XCircle } from "lucide-react";

export default function CafeItemsList() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cafeItems"],
    queryFn: getCafeItems,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCafeItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cafeItems"] }),
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p className="text-center text-gray-500">Loading items...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load items</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
          <FileText size={40} className="text-yellow-300" /> Cafe Items
        </h1>

        <Link
          href="/cafeitems/add"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl shadow-lg transition"
        >
          <PlusCircle size={20} /> Add Item
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((item) => (
          <div key={item._id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <FileText size={60} className="text-white opacity-80" />
            </div>
            <div className="p-5 space-y-3">
              <h2 className="text-2xl font-bold text-gray-800">{item.name}</h2>
              <p className="text-gray-600 text-sm">{item.description || "No description available"}</p>

              <div className="flex items-center gap-2 text-gray-700">
                <DollarSign className="text-green-600" size={18} />
                <span className="font-semibold">{item.price} / unit</span>
              </div>

              <p className="text-gray-700"><strong>Category:</strong> {item.category || "N/A"}</p>
              <p className="text-gray-700"><strong>Quantity:</strong> {item.quantity ?? "N/A"}</p>

              <div className="flex items-center gap-2">
                {item.inStock ? <CheckCircle2 className="text-green-500" size={18} /> : <XCircle className="text-red-500" size={18} />}
                <span className="text-sm">{item.inStock ? "In Stock" : "Out of Stock"}</span>
              </div>
            </div>
            <div className="flex justify-between p-4 border-t bg-gray-50">
              <button onClick={() => router.push(`/cafeitems/${item._id}/edit`)} className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition">
                <Pencil size={16} /> Edit
              </button>
              <button onClick={() => handleDelete(item._id)} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
