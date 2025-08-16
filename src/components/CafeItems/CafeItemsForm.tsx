"use client";
import { useForm } from "react-hook-form";
import { CafeItemFormInputs } from "@/services/cafeItemsService";
import { FileText, DollarSign } from "lucide-react";

interface Props {
  initialValues: CafeItemFormInputs;
  onSubmit: (data: CafeItemFormInputs) => void;
  buttonLabel: string;
}

export default function CafeItemForm({ initialValues, onSubmit, buttonLabel }: Props) {
  const {
    register, handleSubmit,
    formState: { errors },
  } = useForm<CafeItemFormInputs>({
    defaultValues: {
      name: initialValues.name,
      description: initialValues.description || "",
      price: initialValues.price,
      category: initialValues.category || "",
      inStock: initialValues.inStock,
      quantity: initialValues.quantity,
    },
  });

  const onFormSubmit = (data: CafeItemFormInputs) => {
    onSubmit({
      ...data,
      price: Number(data.price),
      quantity: data.quantity !== undefined ? Number(data.quantity) : data.quantity,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="bg-white shadow-xl rounded-2xl p-6 space-y-5 border border-gray-200">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" /> Name
        </label>
        <input type="text" placeholder="Enter name" {...register("name", { required: "Name is required" })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1"><FileText className="w-4 h-4 text-indigo-500" /> Description</label>
        <textarea rows={3} placeholder="Enter description" {...register("description")} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1"><DollarSign className="w-4 h-4 text-indigo-500" /> Price</label>
        <input type="number" step="0.01" placeholder="Enter price" {...register("price", { required: "Price is required", valueAsNumber: true })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <input type="text" placeholder="Enter category" {...register("category")} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
        <input type="number" placeholder="Enter quantity" {...register("quantity", { valueAsNumber: true })} className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">In Stock</label>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="inStock" {...register("inStock")} className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
          <label htmlFor="inStock" className="text-sm text-gray-700">Mark as In Stock</label>
        </div>
      </div>

      <button type="submit" className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md hover:opacity-90 transition">
        {buttonLabel}
      </button>
    </form>
  );
}
