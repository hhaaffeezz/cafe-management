"use client";
import { useForm } from "react-hook-form";
import { MembershipFormInputs } from "../../services/membershipsService";
import { Star, ClipboardX, CalendarDays, DollarSign } from "lucide-react";

interface Props {
  initialValues: MembershipFormInputs;
  onSubmit: (data: MembershipFormInputs) => void;
  buttonLabel: string;
}

export default function MembershipForm({ initialValues, onSubmit, buttonLabel }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<MembershipFormInputs>({
    defaultValues: initialValues,
  });

  const onFormSubmit = (data: MembershipFormInputs) => onSubmit({
    ...data,
    duration: Number(data.duration),
    price: Number(data.price),
  });

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="bg-white shadow-xl rounded-2xl p-6 space-y-5 border border-gray-200">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <Star className="w-4 h-4 text-indigo-500" /> Name
        </label>
        <input
          type="text"
          placeholder="Membership name"
          {...register("name", { required: "Name is required" })}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <ClipboardX className="w-4 h-4 text-indigo-500" /> Description
        </label>
        <textarea
          rows={3}
          placeholder="Enter a description"
          {...register("description")}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <CalendarDays className="w-4 h-4 text-indigo-500" /> Duration (days)
        </label>
        <input
          type="number"
          placeholder="Enter duration"
          {...register("duration", { required: "Duration is required", valueAsNumber: true })}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.duration && <p className="text-red-500 text-sm mt-1">{errors.duration.message}</p>}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <DollarSign className="w-4 h-4 text-indigo-500" /> Price
        </label>
        <input
          type="number"
          step="0.01"
          placeholder="Enter price"
          {...register("price", { required: "Price is required", valueAsNumber: true })}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="active"
          {...register("active")}
          className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="active" className="text-sm text-gray-700">Active</label>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md hover:opacity-90 transition"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
