"use client";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createMembership, MembershipFormInputs } from "../../../services/membershipsService";
import MembershipForm from "../../../components/Memberships/MembershipForm";

export default function AddMembershipPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: MembershipFormInputs) => createMembership(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memberships"] });
      router.push("/memberships");
    },
  });

  const initialValues: MembershipFormInputs = {
    name: "",
    description: "",
    duration: null,
    price: null,
    active: true,
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Membership</h1>
      <MembershipForm
        initialValues={initialValues}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Create"
      />
    </div>
  );
}
