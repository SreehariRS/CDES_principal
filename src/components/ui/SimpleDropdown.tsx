"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type DropdownOption = {
    label: string;
    value: string;
};

type SimpleDropdownProps = {
    options: DropdownOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    className?: string;
    buttonClassName?: string;
    menuClassName?: string;
    align?: "left" | "right";
    width?: string;
    customLabel?: string;
};

const defaultOptions: DropdownOption[] = [{ label: "Today", value: "today" }];

export function SimpleDropdown({
    options = defaultOptions,
    value,
    defaultValue,
    onChange,
    className = "",
    buttonClassName = "",
    menuClassName = "",
    align = "right",
    width = "w-36",
    customLabel,
}: SimpleDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value ?? "");
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    const selectedValue = value ?? internalValue;
    const selectedOption = useMemo(() => {
        return options.find((opt) => opt.value === selectedValue) ?? options[0];
    }, [options, selectedValue]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (optionValue: string) => {
        if (!value) {
            setInternalValue(optionValue);
        }
        if (onChange) {
            onChange(optionValue);
        }
        setIsOpen(false);
    };

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold shadow-sm transition ${
                    isOpen ? "border-[#1D4ED8] bg-[#1D4ED8] text-white" : "border-[#C084FC] bg-white text-[#2D2A32]"
                } ${buttonClassName}`}
            >
                {customLabel || selectedOption?.label}
                <svg
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5 7.5L10 12.5L15 7.5"
                        stroke={isOpen ? "white" : "#111827"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
            {isOpen && (
                <div
                    className={`absolute ${align === "right" ? "right-0" : "left-0"} mt-2 ${width} overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-lg ${menuClassName}`}
                >
                    {options.map((option, index) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleSelect(option.value)}
                            className={`flex w-full py-2 pl-4 text-left text-sm font-medium transition ${
                                selectedValue === option.value ? "bg-[#1D4ED8] text-white" : "text-[#2D2A32] hover:bg-[#F3F4F6]"
                            } ${index === 0 ? "rounded-t-2xl" : ""} ${
                                index === options.length - 1 ? "rounded-b-2xl" : ""
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}


