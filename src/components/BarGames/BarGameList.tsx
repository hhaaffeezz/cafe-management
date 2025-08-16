"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBarGames, deleteBarGame } from "@/services/barGamesService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, DollarSign, CheckCircle2, XCircle, Pencil, Trash2, PlusCircle } from "lucide-react";

export default function BarGamesList() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["barGames"],
    queryFn: getBarGames,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBarGame,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["barGames"] });
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this game?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p className="text-center text-gray-500">Loading games...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load games</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
          <Gamepad2 size={40} className="text-yellow-300" />
          Bar Games
        </h1>

        <Link
          href="/bargames/add"
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-5 py-2 rounded-xl shadow-lg transition"
        >
          <PlusCircle size={20} />
          Add Game
        </Link>
      </div>

      {/* Games List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((game) => (
          <div
            key={game._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            {/* Image */}
            <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <Gamepad2 size={60} className="text-white opacity-80" />
            </div>

            {/* Game Info */}
            <div className="p-5 space-y-3">
              <h2 className="text-2xl font-bold text-gray-800">{game.name}</h2>
              <p className="text-gray-600 text-sm">{game.description || "No description available"}</p>

              <div className="flex items-center gap-2 text-gray-700">
                <DollarSign className="text-green-600" size={18} />
                <span className="font-semibold">{game.pricePerHour} / hour</span>
              </div>

              <div className="flex items-center gap-2">
                {game.available ? (
                  <CheckCircle2 className="text-green-500" size={18} />
                ) : (
                  <XCircle className="text-red-500" size={18} />
                )}
                <span className="text-sm">{game.available ? "Available" : "Unavailable"}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between p-4 border-t bg-gray-50">
              <button
                onClick={() => router.push(`/bargames/${game._id}/edit`)}
                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                <Pencil size={16} /> Edit
              </button>

              <button
                onClick={() => handleDelete(game._id)}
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
