"use client";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCustomer, CustomerFormInputs } from "../../../services/customers";
import CustomerForm from "../../../components/customers/CustomersForm";

export default function AddCustomerPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: CustomerFormInputs) => createCustomer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      router.push("/customers");
    },
  });

  const initialValues: CustomerFormInputs = {
    name: "",
    email: "",
    phone: "",
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Customer</h1>
      <CustomerForm
        initialValues={initialValues}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Create"
      />
    </div>
  );
}
