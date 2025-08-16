"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBarGame, BarGameFormInputs } from "@/services/barGamesService";
import BarGameForm from "@/components/BarGames/BarGameForm";

export default function AddBarGamePage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: BarGameFormInputs) => createBarGame(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["barGames"] });
      router.push("/bargames");
    },
  });

  const initialValues: BarGameFormInputs = {
  name: "",
  description: "",
  pricePerHour: null,
  available: true, // or false depending on your default
};

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Game</h1>
      <BarGameForm
        initialValues={initialValues}
        onSubmit={(data: BarGameFormInputs) => mutation.mutate(data)}
        buttonLabel="Create"
      />
    </div>
  );
}