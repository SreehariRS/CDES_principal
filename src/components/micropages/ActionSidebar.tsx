"use client";

import { useRouter } from "next/navigation";

import { CustomerDropdown, type CustomerOption } from "./CustomerDropdown";

type ActionSidebarProps = {
    onClose?: () => void;
    onSelectCustomer?: (option: CustomerOption) => void;
    customers?: CustomerOption[];
    variant?: "standalone" | "modal";
};

export function ActionSidebar({ onClose, onSelectCustomer, customers, variant = "standalone" }: ActionSidebarProps) {
    const router = useRouter();
    const isModal = variant === "modal";

    const handleCustomerSelect = (option: CustomerOption) => {
        if (onSelectCustomer) {
            onSelectCustomer(option);
            return;
        }
        const params = new URLSearchParams({
            customer: option.customer,
            rating: option.rating.toString(),
        });
        router.push(`/micropages/action-sidebar2?${params.toString()}`);
    };

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            router.back();
        }
    };

    const sidebarClasses = [
        "flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg bg-white shadow-[0px_10px_40px_rgba(0,0,0,0.3)]",
        isModal ? "max-w-full" : "",
    ]
        .filter(Boolean)
        .join(" ");

    const sidebarContent = (
        <div className={sidebarClasses}>
            {/* Header Section */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[#7B2CBF] to-[#5A189A] p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M9 3H4C3.44772 3 3 3.44772 3 4V9C3 9.55228 3.44772 10 4 10H9C9.55228 10 10 9.55228 10 9V4C10 3.44772 9.55228 3 9 3Z"
                                fill="white"
                            />
                            <path
                                d="M20 3H15C14.4477 3 14 3.44772 14 4V9C14 9.55228 14.4477 10 15 10H20C20.5523 10 21 9.55228 21 9V4C21 3.44772 20.5523 3 20 3Z"
                                fill="white"
                            />
                            <path
                                d="M9 14H4C3.44772 14 3 14.4477 3 15V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V15C10 14.4477 9.55228 14 9 14Z"
                                fill="white"
                            />
                            <path
                                d="M20 14H15C14.4477 14 14 14.4477 14 15V20C14 20.5523 14.4477 21 15 21H20C20.5523 21 21 20.5523 21 20V15C21 14.4477 20.5523 14 20 14Z"
                                fill="white"
                            />
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1">
                        <h1 className="font-heading text-lg font-semibold leading-[1.4] text-white">Add New Action</h1>
                        <p className="font-body text-[13px] leading-[1.4] text-white/80">
                            Follow-up on low customer ratings
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={handleClose}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/20 transition-colors hover:bg-white/30"
                >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1 1L11 11M11 1L1 11"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>

            {/* Action ID Section */}
            <div className="flex shrink-0 items-center border-b border-[rgba(239,183,0,0.2)] bg-[rgba(239,183,0,0.1)] px-6 py-3.5">
                <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M8 0L9.5 5L14.5 5.5L10.5 9L12 14L8 11.5L4 14L5.5 9L1.5 5.5L6.5 5L8 0Z"
                                fill="#EFB700"
                            />
                        </svg>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="font-body text-sm font-medium leading-[1.4] text-[#2D2A32]">Action ID:</span>
                        <span className="font-body text-sm font-bold leading-[1.4] text-[#5A189A]">#ACT-003</span>
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="flex flex-1 flex-col gap-5 overflow-hidden p-6">
                <div className="flex flex-col gap-2">
                    <label className="font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                        Customer Name*
                    </label>
                    <CustomerDropdown options={customers} onSelect={handleCustomerSelect} />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                        Responsible Staff*
                    </label>
                    <div className="flex h-11 items-center justify-between rounded-lg border border-[#D1D5DB] bg-white px-3 transition-colors hover:border-[#9D4EDD]">
                        <div className="flex items-center gap-2 flex-1">
                            <span className="text-base leading-[1.5]">🧑‍💼</span>
                            <span className="font-body text-sm leading-[1.4] text-[#6C6A73]">
                                Assign staff to resolve issue
                            </span>
                        </div>
                        <svg
                            className="h-5 w-5 shrink-0"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M5 7.5L10 12.5L15 7.5"
                                stroke="#6C6A73"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <label className="w-full font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                        Comments / Notes
                    </label>
                    <div className="relative flex h-[120px] w-full flex-col rounded-lg border border-[#D1D5DB] bg-white transition-colors hover:border-[#9D4EDD]">
                        <div className="flex flex-1 items-start gap-2 p-3">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center text-base leading-[1.5]">
                                ✏️
                            </span>
                            <span className="flex-1 font-body text-sm leading-[1.4] text-[#ADAEBC]">
                                Add remarks or Click Insights button
                            </span>
                        </div>
                        <div className="absolute bottom-2.5 right-3 font-body text-xs leading-[1.4] text-[#6C6A73]">
                            0/300
                        </div>
                    </div>
                    <button className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#B0A6C2] bg-transparent px-3 py-1.5 font-body text-[13px] font-medium leading-[1.4] text-[#5B2D91] transition-all hover:border-[#5B2D91] hover:bg-[rgba(91,45,145,0.08)]">
                        <svg
                            className="h-3 w-3 shrink-0"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle cx="6" cy="6" r="5" stroke="#5B2D91" strokeWidth="1.5" fill="none" />
                            <path d="M6 3V6L8 8" stroke="#5B2D91" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <span>Get Insights</span>
                    </button>
                </div>
            </div>

            {/* Footer Section */}
            <div className="flex shrink-0 items-center gap-3 border-t border-[rgba(157,78,221,0.2)] bg-white p-4">
                <button
                    type="button"
                    onClick={handleClose}
                    className="flex h-12 w-[100px] items-center justify-center rounded-lg border border-[#9D4EDD] bg-transparent font-body text-[15px] font-semibold leading-[1.4] text-[#5A189A] transition-all hover:bg-[rgba(90,24,154,0.08)]"
                >
                    Cancel
                </button>
                <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border-none bg-gradient-to-br from-[#7B2CBF] to-[#5A189A] px-4 py-3 font-body text-[15px] font-semibold leading-[1.4] text-white transition-opacity hover:opacity-90">
                    <svg
                        className="h-4 w-4 shrink-0"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M13.3337 7.33333L8.00033 12.6667L2.66699 7.33333"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path d="M8 3.33333V12.6667" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span>Save Action</span>
                </button>
            </div>
        </div>
    );

    if (isModal) {
        return sidebarContent;
    }

    return <div className="flex min-h-screen items-center justify-center bg-[#2D2A32] p-5">{sidebarContent}</div>;
}
