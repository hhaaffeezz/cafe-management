"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMemberships, deleteMembership } from "../../services/membershipsService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Edit, Trash2, PlusCircle } from "lucide-react";

export default function MembershipsList() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["memberships"],
    queryFn: getMemberships,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMembership,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["memberships"] }),
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this membership?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p className="text-center text-gray-500">Loading memberships...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load memberships</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
          <Star size={40} className="text-yellow-300" /> Memberships
        </h1>
        <Link
          href="/memberships/add"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl shadow-lg transition"
        >
          <PlusCircle size={20} /> Add Membership
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((m) => (
          <div
            key={m._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="p-5 space-y-2">
              <h2 className="text-2xl font-bold text-gray-800">{m.name}</h2>
              <p className="text-gray-600 text-sm">{m.description || "No description"}</p>
              <div className="text-gray-700"><strong>Duration:</strong> {m.duration} days</div>
              <div className="text-gray-700"><strong>Price:</strong> ${m.price}</div>
              <div className="flex items-center gap-2">
                {m.active ? (
                  <span className="text-green-600 font-semibold">Active</span>
                ) : (
                  <span className="text-red-600 font-semibold">Inactive</span>
                )}
              </div>
            </div>
            <div className="flex justify-between p-4 border-t bg-gray-50">
              <button
                onClick={() => router.push(`/memberships/${m._id}/edit`)}
                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                <Edit size={16} /> Edit
              </button>
              <button
                onClick={() => handleDelete(m._id)}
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
