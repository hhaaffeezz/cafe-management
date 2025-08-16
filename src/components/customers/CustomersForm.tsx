"use client";
import { useForm } from "react-hook-form";
import { CustomerFormInputs } from "../../services/customers";
import { User, Mail, Phone } from "lucide-react";

interface Props {
  initialValues: CustomerFormInputs;
  onSubmit: (data: CustomerFormInputs) => void;
  buttonLabel: string;
}

export default function CustomerForm({ initialValues, onSubmit, buttonLabel }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<CustomerFormInputs>({
    defaultValues: initialValues,
  });

  const onFormSubmit = (data: CustomerFormInputs) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="bg-white shadow-xl rounded-2xl p-6 space-y-5 border border-gray-200">
      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <User className="w-4 h-4 text-indigo-500" /> Name
        </label>
        <input type="text" placeholder="Enter name" {...register("name", { required: "Name is required" })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <Mail className="w-4 h-4 text-indigo-500" /> Email
        </label>
        <input type="email" placeholder="Enter email" {...register("email", { required: "Email is required" })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <Phone className="w-4 h-4 text-indigo-500" /> Phone
        </label>
        <input type="text" placeholder="Enter phone" {...register("phone", { required: "Phone is required" })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
      </div>

      <button type="submit" className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md hover:opacity-90 transition">
        {buttonLabel}
      </button>
    </form>
  );
}
