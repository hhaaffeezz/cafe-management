"use client";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCafeItem, CafeItemFormInputs } from "@/services/cafeItemsService";
import CafeItemForm from "@/components/CafeItems/CafeItemsForm";

export default function AddCafeItemPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: CafeItemFormInputs) => createCafeItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cafeItems"] });
      router.push("/cafeitems");
    },
  });

  const initialValues: CafeItemFormInputs = {
    name: "",
    description: "",
    price: null,
    category: "",
    inStock: true,
    quantity: null,
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Item</h1>
      <CafeItemForm
        initialValues={initialValues}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Create"
      />
    </div>
  );
}
