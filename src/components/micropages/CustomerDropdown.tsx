"use client";

import { useState } from "react";

export type CustomerOption = {
    id: string;
    customer: string;
    rating: number;
    issue?: string | null;
    feedbackId?: string;
    clientId?: string;
    ticketId?: string;
    questionKeyword?: string;
    questionKey?: string;
};

const defaultCustomers: CustomerOption[] = [
    { id: "default-1", customer: "Rajesh Sharma", rating: 4.0, issue: "Bill Explanation" },
    { id: "default-2", customer: "Anita Patel", rating: 5.5, issue: "Complaint Resolution" },
    { id: "default-3", customer: "Divya Menon", rating: 6.0, issue: "Supervisor Courtesy" },
    { id: "default-4", customer: "Kavitha Murthy", rating: 5.8, issue: "Delayed delivery experience" },
    { id: "default-5", customer: "Arjun Shenoy", rating: 4.5, issue: "Service center wait time" },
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
        <div className="relative w-full">
            <button
                type="button"
                onClick={handleToggle}
                className={`flex h-11 w-full items-center rounded-lg border ${isOpen ? "border-[#9D4EDD]" : "border-[#D1D5DB] hover:border-[#9D4EDD]"} bg-white px-3 pr-10 font-body text-left text-sm leading-[1.4] text-[#2D2A32] transition-colors focus:border-[#9D4EDD] focus:outline-none`}
            >
                <div className="flex flex-1 items-center gap-2">
                    <span className="text-base leading-[1.5]">👤</span>
                    <span className={`${selectedName ? "text-[#2D2A32]" : "text-[#6C6A73]"}`}>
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
            </button>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#6C6A73]">
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d={isOpen ? "M5 12.5L10 7.5L15 12.5" : "M5 7.5L10 12.5L15 7.5"}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            {isOpen && (
                <div className="absolute left-0 right-0 top-full z-10 mt-2 max-h-48 divide-y divide-[#F1F5F9] overflow-y-auto rounded-lg border border-[#E5E7EB] bg-white shadow-[0px_10px_25px_rgba(0,0,0,0.08)]">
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

