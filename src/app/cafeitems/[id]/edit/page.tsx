"use client";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCafeItemById, updateCafeItem, CafeItemFormInputs } from "@/services/cafeItemsService";
import CafeItemForm from "@/components/CafeItems/CafeItemsForm";

export default function EditCafeItemPage() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: item, isLoading, isError } = useQuery({
    queryKey: ["cafeItem", id],
    queryFn: () => getCafeItemById(id as string),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: CafeItemFormInputs) => updateCafeItem(data, id as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cafeItems"] });
      queryClient.invalidateQueries({ queryKey: ["cafeItem", id] });
      router.push("/cafeitems");
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load item</p>;
  if (!item) return <p>Item not found</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Item</h1>
      <CafeItemForm
        initialValues={item}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Update"
      />
    </div>
  );
}
