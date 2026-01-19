"use client";

import { Button, ImageUpload, Modal, TextInput } from "@/components";
import type { CreateApiRes, CreateProductModalProps } from "@/types";
import { api, CreateProductForm, createProductSchema } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const CreateProductModal = ({
  isModalOpen,
  closeModal,
  setProducts,
}: CreateProductModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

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
    setUploadProgress(0);
  };

  const onSubmit = async (data: CreateProductForm) => {
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      // Prepare form data for submission
      const formData = new FormData();
      Object.entries(data).map(([key, value]) => {
        if (value) formData.append(key, value as string | Blob);
      });

      const res = await api.post<CreateApiRes>("/product/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          setUploadProgress(progress);
        },
      });

      toast.success(res.message);
      setProducts((prev) => [res.product, ...prev]);
      handleCloseModal();
    } catch (error) {
      toast.error((error as Error)?.message);
      setUploadProgress(0);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      title="Add a product"
      description="Fill in the details below to add a new payable product."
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
            loadingText={
              uploadProgress > 0 && uploadProgress < 100
                ? `Uploading ${uploadProgress}%...`
                : "Saving product..."
            }
          >
            Create product
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateProductModal;
