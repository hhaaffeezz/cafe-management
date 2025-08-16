"use client";

import { useForm } from "react-hook-form";
import { BarGameFormInputs } from "@/services/barGamesService";
import { Gamepad2, DollarSign, FileText } from "lucide-react";

interface Props {
  initialValues: BarGameFormInputs;
  onSubmit: (data: BarGameFormInputs) => void;
  buttonLabel: string;
}

export default function BarGameForm({ initialValues, onSubmit, buttonLabel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BarGameFormInputs>({
    defaultValues: {
      name: initialValues.name,
      description: initialValues.description || "",
      pricePerHour: initialValues.pricePerHour,
    },
  });

  const onFormSubmit = (data: BarGameFormInputs) => {
    onSubmit({
      ...data,
      pricePerHour: Number(data.pricePerHour),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="bg-white shadow-xl rounded-2xl p-6 space-y-5 border border-gray-200"
    >
      {/* Game Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <Gamepad2 className="w-4 h-4 text-indigo-500" /> Game Name
        </label>
        <input
          type="text"
          placeholder="Enter game name"
          {...register("name", { required: "Game name is required" })}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <FileText className="w-4 h-4 text-indigo-500" /> Description
        </label>
        <textarea
          placeholder="Enter description"
          rows={3}
          {...register("description")}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      {/* Price Per Hour */}
      <div>
        <label className="block text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
          <DollarSign className="w-4 h-4 text-indigo-500" /> Price Per Hour
        </label>
        <input
          type="number"
          step="0.01"
          placeholder="Enter price"
          {...register("pricePerHour", {
            required: "Price is required",
            valueAsNumber: true,
          })}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.pricePerHour && (
          <p className="text-red-500 text-sm mt-1">{errors.pricePerHour.message}</p>
        )}
      </div>

      <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Availability
  </label>
  <div className="flex items-center gap-3">
    <input
      type="checkbox"
      id="available"
      {...register("available")}
      className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
    />
    <label htmlFor="available" className="text-sm text-gray-700">
      Mark as Available
    </label>
  </div>
</div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md hover:opacity-90 transition"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
