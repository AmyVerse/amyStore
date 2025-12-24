"use client";
import { useState } from "react";

interface ColorVariant {
  name: string;
  hex: string;
  mainImage: string;
  sizes: SizeVariant[];
  images: string[];
}

interface SizeVariant {
  size: string;
  stock: number;
  priceOverride?: number | null;
}

export default function AdminPage() {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    brand: "",
    basePrice: "",
  });

  const [colors, setColors] = useState<ColorVariant[]>([]);
  const [currentColor, setCurrentColor] = useState<ColorVariant>({
    name: "",
    hex: "",
    mainImage: "",
    sizes: [],
    images: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentColor((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSize = () => {
    setCurrentColor((prev) => ({
      ...prev,
      sizes: [...prev.sizes, { size: "", stock: 0 }],
    }));
  };

  const updateSize = (
    index: number,
    field: keyof SizeVariant,
    value: string | number | null
  ) => {
    setCurrentColor((prev) => ({
      ...prev,
      sizes: prev.sizes.map((size, i) =>
        i === index ? { ...size, [field]: value } : size
      ),
    }));
  };

  const removeSize = (index: number) => {
    setCurrentColor((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index),
    }));
  };

  const addImage = () => {
    setCurrentColor((prev) => ({
      ...prev,
      images: [...prev.images, ""],
    }));
  };

  const updateImage = (index: number, value: string) => {
    setCurrentColor((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => (i === index ? value : img)),
    }));
  };

  const removeImage = (index: number) => {
    setCurrentColor((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const addColor = () => {
    if (currentColor.name) {
      setColors((prev) => [...prev, currentColor]);
      setCurrentColor({
        name: "",
        hex: "",
        mainImage: "",
        sizes: [],
        images: [],
      });
    }
  };

  const removeColor = (index: number) => {
    setColors((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          basePrice: parseFloat(formData.basePrice),
          colors: colors,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Product added successfully!");
        // Reset form
        setFormData({
          name: "",
          slug: "",
          description: "",
          brand: "",
          basePrice: "",
        });
        setColors([]);
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (error) {
      setMessage("Error adding product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Add New Product
          </h1>

          {message && (
            <div
              className={`mb-4 p-3 rounded ${
                message.includes("Error")
                  ? "bg-red-100 text-red-700 border border-red-300"
                  : "bg-green-100 text-green-700 border border-green-300"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Product Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Slug *
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Base Price *
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="basePrice"
                  value={formData.basePrice}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Color Variants */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Color Variants
              </h3>

              {/* Added Colors */}
              {colors.map((color, index) => (
                <div key={index} className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">{color.name}</h4>
                    <button
                      type="button"
                      onClick={() => removeColor(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    Hex: {color.hex}, Sizes: {color.sizes.length}, Images:{" "}
                    {color.images.length}
                  </p>
                </div>
              ))}

              {/* Current Color Form */}
              <div className="border border-gray-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium mb-3">Add Color Variant</h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Color Name"
                    value={currentColor.name}
                    onChange={handleColorChange}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="hex"
                    placeholder="Hex Color (e.g., #FF0000)"
                    value={currentColor.hex}
                    onChange={handleColorChange}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="mainImage"
                    placeholder="Main Image URL"
                    value={currentColor.mainImage}
                    onChange={handleColorChange}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sizes */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="font-medium">Sizes</h5>
                    <button
                      type="button"
                      onClick={addSize}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Add Size
                    </button>
                  </div>
                  {currentColor.sizes.map((size, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Size (e.g., US 9)"
                        value={size.size}
                        onChange={(e) =>
                          updateSize(index, "size", e.target.value)
                        }
                        className="flex-1 border border-gray-300 rounded-md px-3 py-1"
                      />
                      <input
                        type="number"
                        placeholder="Stock"
                        value={size.stock}
                        onChange={(e) =>
                          updateSize(
                            index,
                            "stock",
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-20 border border-gray-300 rounded-md px-3 py-1"
                      />
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Price Override"
                        value={size.priceOverride || ""}
                        onChange={(e) =>
                          updateSize(
                            index,
                            "priceOverride",
                            e.target.value ? parseFloat(e.target.value) : null
                          )
                        }
                        className="w-32 border border-gray-300 rounded-md px-3 py-1"
                      />
                      <button
                        type="button"
                        onClick={() => removeSize(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                {/* Additional Images */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="font-medium">Additional Images</h5>
                    <button
                      type="button"
                      onClick={addImage}
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                    >
                      Add Image
                    </button>
                  </div>
                  {currentColor.images.map((image, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Image URL"
                        value={image}
                        onChange={(e) => updateImage(index, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-1"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addColor}
                  className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
                >
                  Add This Color
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-md text-white ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {isSubmitting ? "Adding..." : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
