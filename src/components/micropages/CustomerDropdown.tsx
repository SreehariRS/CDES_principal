"use client";

import { useState } from "react";

export type CustomerOption = {
    customer: string;
    rating: number;
};

const defaultCustomers: CustomerOption[] = [
    { customer: "Rajesh Sharma", rating: 4.0 },
    { customer: "Anita Patel", rating: 5.5 },
    { customer: "Divya Menon", rating: 6.0 },
    { customer: "Kavitha Murthy", rating: 5.8 },
    { customer: "Arjun Shenoy", rating: 4.5 },
];

type CustomerDropdownProps = {
    options?: CustomerOption[];
    selectedOption?: CustomerOption | null;
    placeholder?: string;
    onSelect?: (option: CustomerOption) => void;
};

export function CustomerDropdown({ options, selectedOption, placeholder = "Select customer with low rating", onSelect }: CustomerDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const customerOptions = options && options.length > 0 ? options : defaultCustomers;

    const handleToggle = () => {
        setIsOpen((prev) => !prev);
    };

    const handleSelect = (option: CustomerOption) => {
        setIsOpen(false);
        if (onSelect) {
            onSelect(option);
        }
    };

    const selectedName = selectedOption?.customer;
    const selectedRating = selectedOption?.rating;

    return (
        <div className="flex flex-col gap-2 rounded-lg border border-[#D1D5DB] bg-white p-3">
            <button
                type="button"
                onClick={handleToggle}
                className="flex h-11 items-center justify-between rounded-md border border-transparent px-2 transition-colors hover:border-[#9D4EDD]"
            >
                <div className="flex items-center gap-2 flex-1">
                    <span className="text-base leading-[1.5]">👤</span>
                    <span className="font-body text-sm leading-[1.4] text-[#6C6A73]">
                        {selectedName ? (
                            <>
                                <span className="text-[#2D2A32]">{selectedName}</span>{" "}
                                <span className="font-semibold text-[#f40b0b]">
                                    Rating: {selectedRating?.toFixed(1)}
                                </span>
                            </>
                        ) : (
                            placeholder
                        )}
                    </span>
                </div>
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d={isOpen ? "M5 12.5L10 7.5L15 12.5" : "M5 7.5L10 12.5L15 7.5"}
                        stroke="#6C6A73"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
            {isOpen && (
                <div className="max-h-48 divide-y divide-[#F1F5F9] overflow-y-auto rounded-md border border-[#F1F5F9]">
                    {customerOptions.map((customer, index) => (
                        <button
                            key={`${customer.customer}-${customer.rating}-${index}`}
                            type="button"
                            onClick={() => handleSelect(customer)}
                            className="flex w-full items-center justify-between px-3 py-2 text-left transition-colors hover:bg-[#F8F6FF]"
                        >
                            <div className="flex items-center gap-2">
                                <span className="font-body text-sm text-[#2D2A32]">{customer.customer}</span>
                                <span className="font-body text-xs font-semibold text-[#f40b0b]">
                                    Rating: {customer.rating.toFixed(1)}
                                </span>
                            </div>
                        </button>
                    ))}
                    {customerOptions.length === 0 && (
                        <div className="px-3 py-2 text-sm text-[#6C6A73]">No customers available</div>
                    )}
                </div>
            )}
        </div>
    );
}

export { defaultCustomers };

