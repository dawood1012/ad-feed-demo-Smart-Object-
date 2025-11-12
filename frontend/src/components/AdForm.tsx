'use client';

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES, DEFAULT_CATEGORY } from "@/lib/constants";
import { adSchema, type AdSchema } from "@/lib/validators";

interface Props {
  onCreated?: () => void;
}

export function AdForm({ onCreated }: Props) {
  const { postAd } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<AdSchema>({
    resolver: zodResolver(adSchema),
    defaultValues: {
      category: DEFAULT_CATEGORY,
      subCategory: CATEGORIES[DEFAULT_CATEGORY][0],
    },
  });

  const category = watch("category");

  const subCategories = useMemo(() => {
    return CATEGORIES[category] ?? [];
  }, [category]);

  const onSubmit = handleSubmit(async (values, event) => {
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      const formData = new FormData();
      formData.append("category", values.category);
      formData.append("subCategory", values.subCategory);
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("price", values.price);

      const formElement = event?.target as HTMLFormElement & {
        media?: { files: FileList };
      };

      const files = formElement?.media?.files;

      if (files) {
        Array.from(files).forEach((file) => {
          formData.append("media", file);
        });
      }

      await postAd(formData);
      reset();
      setPreviewUrls([]);
      setSuccess("Ad posted successfully!");
      onCreated?.();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unable to create ad. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  });

  const handleMediaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    const urls = Array.from(files).map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  // Cleanup previews on unmount
  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Create a new ad</h2>
      <p className="mt-1 text-sm text-slate-500">
        Fill in the details below and we&apos;ll polish it with AI copywriting.
      </p>

      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none"
              {...register("category")}
            >
              {Object.keys(CATEGORIES).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Sub-category
            </label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none"
              {...register("subCategory")}
            >
              {subCategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
            {errors.subCategory && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.subCategory.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Post title
          </label>
          <input
            type="text"
            placeholder="Summarize the offer..."
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none"
            {...register("title")}
          />
          {errors.title && (
            <p className="mt-1 text-xs text-rose-500">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            rows={5}
            placeholder="Describe what makes this ad special..."
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none"
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Price (USD)
            </label>
            <input
              type="number"
              step=".01"
              min={0}
              placeholder="0.00"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none"
              {...register("price")}
            />
            {errors.price && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Media upload
            </label>
            <input
              type="file"
              multiple
              accept="image/*,video/mp4"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-slate-400 focus:outline-none file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white file:hover:bg-slate-700"
              {...register("media")}
              onChange={handleMediaChange}
            />
            <p className="mt-1 text-xs text-slate-400">
              Upload up to 5 images or MP4 videos (max 15MB each).
            </p>
          </div>
        </div>

        {previewUrls.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {previewUrls.map((url) => (
              <Image
                key={url}
                src={url}
                alt="Preview"
                width={320}
                height={180}
                unoptimized
                className="h-28 w-full rounded-xl border border-dashed border-slate-300 object-cover"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-600">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Publishing..." : "Publish Ad"}
        </button>
      </form>
    </section>
  );
}

