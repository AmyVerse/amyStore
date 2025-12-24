"use client";
import { Pencil } from "lucide-react";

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

interface AddressDisplayProps {
  address: Address;
  onEditAction: () => void;
}

export default function AddressDisplay({
  address,
  onEditAction,
}: AddressDisplayProps) {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <div className="text-sm space-y-1 text-gray-700">
          <p className="font-bold">{address.name}</p>
          <p>{address.addressLine1}</p>
          {address.addressLine2 && <p>{address.addressLine2}</p>}
          <p>
            {address.city}, {address.state} {address.postalCode}
          </p>
          <p className="mt-2">+91 {address.phone}</p>
        </div>
        <button
          onClick={onEditAction}
          className="text-sm flex items-center text-gray-600 hover:text-gray-900"
        >
          <Pencil className="h-3.5 w-3.5 mr-1" />
          Edit
        </button>
      </div>
    </div>
  );
}
