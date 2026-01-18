"use client";

import { Button, ImageUpload, Modal, TextInput } from "@/components";
import { CreateProductModalProps, Product } from "@/types";
import { CreateProductForm, createProductSchema } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const CreateProductModal = ({
  isModalOpen,
  closeModal,
  setProducts,
}: CreateProductModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createProductSchema),
  });

  const handleCloseModal = () => {
    closeModal();
    reset();
  };

  const onSubmit = async (values: CreateProductForm) => {
    setIsSubmitting(true);
    try {
      // ✅ Ready for your API call later
      console.log("Create product payload (ready for API):", values);

      const localImageUrl = URL.createObjectURL(values.image);

      const newProduct: Product = {
        id: `p_${Date.now()}`,
        title: values.title,
        imageUrl: localImageUrl,
        description: values.description ?? null,
        price: values.price,
        quantity: typeof values.quantity === "number" ? values.quantity : null,
        created_at: new Date().toISOString(),
      };

      setProducts((prev) => [newProduct, ...prev]);
      handleCloseModal();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      title="Add a product"
      description="Fill in the details below. You’ll plug your API call into the submit handler."
      onClose={handleCloseModal}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextInput
            label="Title"
            name="title"
            register={register}
            error={errors.title?.message}
            placeholder="e.g., Silver Necklace"
            autoComplete="off"
            disabled={isSubmitting}
          />

          <TextInput
            label="Price (XAF)"
            name="price"
            register={register}
            error={errors.price?.message}
            placeholder="e.g., 15000"
            inputMode="numeric"
            autoComplete="off"
            disabled={isSubmitting}
          />
        </div>

        {/* ✅ Controller fixes validation for file input */}
        <Controller
          control={control}
          name="image"
          render={({ field }) => (
            <ImageUpload
              label="Product image"
              value={(field.value as File) ?? null}
              onChange={(file) => field.onChange(file)}
              error={errors.image?.message}
              helperText="A clean product photo works best."
              disabled={isSubmitting}
            />
          )}
        />

        <TextInput
          label="Description (optional)"
          name="description"
          register={register}
          error={errors.description?.message}
          placeholder="Short description of the product..."
          autoComplete="off"
          disabled={isSubmitting}
        />

        <TextInput
          label="Quantity (optional)"
          name="quantity"
          register={register}
          error={errors.quantity?.message}
          placeholder="e.g., 10"
          inputMode="numeric"
          autoComplete="off"
          disabled={isSubmitting}
          helperText="Leave empty for Unlimited."
        />

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={handleCloseModal}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <Button
            type="submit"
            className="sm:w-auto"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            loadingText="Saving product..."
          >
            Create product
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateProductModal;
