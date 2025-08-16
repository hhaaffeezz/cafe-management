"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBarGameById, updateBarGame, BarGameFormInputs } from "@/services/barGamesService";
import BarGameForm from "@/components/BarGames/BarGameForm";

export default function EditBarGamePage() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: game, isLoading, isError } = useQuery({
    queryKey: ["barGame", id],
    queryFn: () => getBarGameById(id as string),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: BarGameFormInputs) => updateBarGame(data, id as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["barGames"] });
      queryClient.invalidateQueries({ queryKey: ["barGame", id] });
      router.push("/bargames");
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load game</p>;
  if (!game) return <p>Game not found</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Game</h1>
      <BarGameForm
        initialValues={game}
        onSubmit={(data: BarGameFormInputs) => mutation.mutate(data)}
        buttonLabel="Update"
      />
    </div>
  );
}