"use client";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCustomerById, updateCustomer, CustomerFormInputs } from "../../../../services/customers";
import CustomerForm from "../../../../components/customers/CustomersForm";

export default function EditCustomerPage() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: cust, isLoading, isError } = useQuery({
    queryKey: ["customer", id],
    queryFn: () => getCustomerById(id as string),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: CustomerFormInputs) => updateCustomer(data, id as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customer", id] });
      router.push("/customers");
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load customer</p>;
  if (!cust) return <p>Customer not found</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Customer</h1>
      <CustomerForm
        initialValues={cust}
        onSubmit={(data) => mutation.mutate(data)}
        buttonLabel="Update"
      />
    </div>
  );
}
