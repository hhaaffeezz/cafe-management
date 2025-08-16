"use client";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMembershipById, updateMembership, MembershipFormInputs } from "../../../../services/membershipsService";
import MembershipForm from "../../../../components/Memberships/MembershipForm";

export default function EditMembershipPage() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: membership, isLoading, isError } = useQuery({
    queryKey: ["membership", id],
    queryFn: () => getMembershipById(id as string),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: MembershipFormInputs) => updateMembership(data, id as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memberships"] });
      queryClient.invalidateQueries({ queryKey: ["membership", id] });
      router.push("/memberships");
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load membership</p>;
  if (!membership) return <p>Membership not found</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Membership</h1>
      <MembershipForm
        initialValues={membership}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Update"
      />
    </div>
  );
}
