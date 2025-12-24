"use client";
import { useState } from "react";

interface Address {
  name?: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}

interface AddressFormProps {
  initialAddress?: Address;
  onSaveAction: (address: Address) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export default function AddressForm({
  initialAddress,
  onSaveAction,
  onCancel,
  isLoading = false,
}: AddressFormProps) {
  const [address, setAddress] = useState<Address>(initialAddress || {});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));

    // Clear error when field is edited
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!address.name?.trim()) newErrors.name = "Name is required";
    if (!address.phone?.trim()) newErrors.phone = "Phone number is required";
    if (!address.addressLine1?.trim())
      newErrors.addressLine1 = "Address is required";
    if (!address.city?.trim()) newErrors.city = "City is required";
    if (!address.state?.trim()) newErrors.state = "State is required";
    if (!address.country?.trim()) newErrors.country = "Country is required";
    if (!address.postalCode?.trim())
      newErrors.postalCode = "Postal code is required";

    // Phone validation (simple check for now)
    if (address.phone && !/^\d{10}$/.test(address.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    // Postal code validation (simple check for India)
    if (address.postalCode && !/^\d{6}$/.test(address.postalCode.trim())) {
      newErrors.postalCode = "Please enter a valid 6-digit postal code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSaveAction(address);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={address.name || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Your full name"
            disabled={isLoading}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={address.phone || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="10-digit mobile number"
            disabled={isLoading}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Address Line 1 */}
        <div className="col-span-2">
          <label
            htmlFor="addressLine1"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Address Line 1 *
          </label>
          <input
            type="text"
            id="addressLine1"
            name="addressLine1"
            value={address.addressLine1 || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.addressLine1 ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="House no., Building, Street, Area"
            disabled={isLoading}
          />
          {errors.addressLine1 && (
            <p className="mt-1 text-sm text-red-600">{errors.addressLine1}</p>
          )}
        </div>

        {/* Address Line 2 */}
        <div className="col-span-2">
          <label
            htmlFor="addressLine2"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Address Line 2
          </label>
          <input
            type="text"
            id="addressLine2"
            name="addressLine2"
            value={address.addressLine2 || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-black focus:border-black"
            placeholder="Landmark, Locality (optional)"
            disabled={isLoading}
          />
        </div>

        {/* City */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="city"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            City *
          </label>
          <input
            type="text"
            id="city"
            name="city"
            value={address.city || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.city ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="City"
            disabled={isLoading}
          />
          {errors.city && (
            <p className="mt-1 text-sm text-red-600">{errors.city}</p>
          )}
        </div>

        {/* State */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="state"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            State *
          </label>
          <input
            type="text"
            id="state"
            name="state"
            value={address.state || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.state ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="State"
            disabled={isLoading}
          />
          {errors.state && (
            <p className="mt-1 text-sm text-red-600">{errors.state}</p>
          )}
        </div>

        {/* Country */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="country"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Country *
          </label>
          <input
            type="text"
            id="country"
            name="country"
            value={address.country || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.country ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Country"
            disabled={isLoading}
          />
          {errors.country && (
            <p className="mt-1 text-sm text-red-600">{errors.country}</p>
          )}
        </div>

        {/* Postal Code */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="postalCode"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Postal Code *
          </label>
          <input
            type="text"
            id="postalCode"
            name="postalCode"
            value={address.postalCode || ""}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-black focus:border-black ${
              errors.postalCode ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Postal Code"
            disabled={isLoading}
          />
          {errors.postalCode && (
            <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-3 mt-6">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            disabled={isLoading}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Saving...
            </span>
          ) : (
            "Save Address"
          )}
        </button>
      </div>
    </form>
  );
}
