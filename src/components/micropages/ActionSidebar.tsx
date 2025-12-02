"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, type FormikHelpers } from "formik";

import { CustomerDropdown, type CustomerOption } from "./CustomerDropdown";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { useStaffForAssignment } from "@/hooks/action";
import { loadActionFormState, saveActionFormState, clearActionFormState } from "@/lib/actionFormStorage";
import { actionFormValidationSchema, type ActionFormValues } from "@/lib/actionFormValidation";
import { createFollowUpAction } from "@/services/action";

type ActionSidebarProps = {
    onClose?: () => void;
    onSelectCustomer?: (option: CustomerOption) => void;
    customers?: CustomerOption[];
    variant?: "standalone" | "modal";
};

export function ActionSidebar({ onClose, onSelectCustomer, customers, variant = "standalone" }: ActionSidebarProps) {
    const router = useRouter();
    const isModal = variant === "modal";
    const [showSuccessBanner, setShowSuccessBanner] = useState(false);
    const [showActionableInsights, setShowActionableInsights] = useState(false);
    const [showCopiedText, setShowCopiedText] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const queryClient = useQueryClient();
    const { data: staffMembers = [], isLoading: isStaffLoading, isError: isStaffError } = useStaffForAssignment();
    const { mutateAsync: createActionMutation, isPending: isSaving } = useMutation({ mutationFn: createFollowUpAction });
    const hasStaffOptions = staffMembers.length > 0;
    const staffDropdownOptions = [
        {
            label: isStaffLoading ? "Loading staff..." : hasStaffOptions ? "Assign staff to resolve issue" : "No staff available",
            value: "",
        },
        ...staffMembers.map((member) => ({
            label: member.name || member.email || "Unnamed staff",
            value: member.id,
        })),
    ];

    const getInitialValues = (): ActionFormValues => {
        const stored = loadActionFormState();
        return {
            customer: null,
            staffId: stored.staffId || "",
            comments: stored.comments || "",
        };
    };

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            router.back();
        }
    };

    const handleCopy = async () => {
        const textToCopy = `• Connect with supervisor for immediate soft skills refresher training
• Review customer interaction protocols and greeting standards
• Schedule one-on-one coaching session on professional communication`;

        try {
            await navigator.clipboard.writeText(textToCopy);
            setShowCopiedText(true);
            setTimeout(() => {
                setShowCopiedText(false);
            }, 2000);
        } catch (err) {
            const textArea = document.createElement("textarea");
            textArea.value = textToCopy;
            textArea.style.position = "fixed";
            textArea.style.left = "-999999px";
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand("copy");
                setShowCopiedText(true);
                setTimeout(() => {
                    setShowCopiedText(false);
                }, 2000);
            } catch (err) {
                console.error("Failed to copy text:", err);
            }
            document.body.removeChild(textArea);
        }
    };

    const handleGetInsights = () => {
        setShowActionableInsights(true);
    };

    const handleSubmit = async (values: ActionFormValues, formikHelpers: FormikHelpers<ActionFormValues>) => {
        if (!values.customer?.id) {
            setFormError("Please select a customer before saving the action.");
            return;
        }
        if (!values.staffId) {
            setFormError("Please assign a responsible staff member.");
            return;
        }

        setFormError(null);

        // Use feedbackId and questionKey directly from the customer object
        // The API already provides these fields separately
        const feedbackId = values.customer.feedbackId;
        const questionKey = values.customer.questionKey;

        if (!feedbackId) {
            setFormError("Missing feedback ID. Please try again.");
            return;
        }

        if (!questionKey) {
            setFormError("Missing question key. Please try again.");
            return;
        }

        const payload = {
            feedbackId: feedbackId,
            assignedTo: values.staffId,
            clientId: values.customer.clientId,
            notes: values.comments.trim() ? values.comments.trim() : undefined,
            priority: "high" as const,
            questionKey: questionKey,
        };

        try {
            await createActionMutation(payload);
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["followUpActions"] }),
                queryClient.invalidateQueries({ queryKey: ["actions"] }),
            ]);
            clearActionFormState();
            formikHelpers.resetForm({
                values: {
                    customer: null,
                    staffId: "",
                    comments: "",
                },
            });
            setShowSuccessBanner(true);
            setTimeout(() => {
                setShowSuccessBanner(false);
                if (isModal && onClose) {
                    setTimeout(onClose, 500);
                }
            }, 1000);
        } catch (error) {
            const message = error instanceof Error ? error.message : "Failed to save action. Please try again.";
            setFormError(message);
        } finally {
            formikHelpers.setSubmitting(false);
        }
    };

    const sidebarClasses = [
        "flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg bg-white shadow-[0px_10px_40px_rgba(0,0,0,0.3)]",
        isModal ? "max-w-full" : "",
    ]
        .filter(Boolean)
        .join(" ");

    const successBanner = showSuccessBanner ? (
        <div className="fixed right-6 top-6 z-10000 flex w-[360px] items-center gap-3 rounded-lg bg-[#3CB371] px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="white" />
                    <path d="M9 16L14 21L23 12" stroke="#3CB371" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <div className="font-heading text-base font-semibold leading-normal text-white">Action saved successfully</div>
        </div>
    ) : null;

    const sidebarContent = (
        <Formik
            initialValues={getInitialValues()}
            validationSchema={actionFormValidationSchema}
            onSubmit={handleSubmit}
            validateOnMount={true}
        >
            {({
                values,
                errors,
                touched,
                setFieldValue,
                handleChange,
                handleBlur,
                isValid,
                setTouched,
                handleSubmit: formikHandleSubmit,
                isSubmitting,
            }) => {
                const currentIssue = values.customer?.issue ?? "Issue details unavailable";
                const isSubmitDisabled = !isValid || isSaving || isSubmitting;
                const submitButtonLabel = isSaving || isSubmitting ? "Saving..." : "Save Action";

                const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                    setTouched({
                        ...touched,
                        customer: true,
                        staffId: true,
                    });
                    formikHandleSubmit(e);
                };

                return (
                    <Form className={sidebarClasses} onSubmit={handleFormSubmit}>
                        {/* Header Section */}
                        <div className="relative flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-linear-to-br from-[#7B2CBF] to-[#5A189A] p-5">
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
                            {successBanner}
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
                        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
                            {/* Customer Name Section */}
                            <div className="flex flex-col gap-2">
                                <label className="font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                                    Customer Name*
                                </label>
                                <CustomerDropdown
                                    options={customers}
                                    selectedOption={values.customer}
                                    onSelect={(option) => {
                                        setFieldValue("customer", option, true);
                                        if (onSelectCustomer) {
                                            onSelectCustomer(option);
                                        }
                                        setFormError(null);
                                    }}
                                />
                                {touched.customer && errors.customer && (
                                    <div className="font-body text-xs leading-[1.4] text-[#DC2626]">
                                        {typeof errors.customer === "string" ? errors.customer : "Please select a customer."}
                                    </div>
                                )}
                            </div>

                            {/* Issue Reported Section */}
                            {values.customer && (
                                <div className="flex items-start gap-3 rounded-lg border border-[#E0D9F5] bg-[#F8F6FF] p-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F4D0DA] p-1">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 1L9.5 6L14.5 7L10.5 10.5L11.5 15.5L8 13L4.5 15.5L5.5 10.5L1.5 7L6.5 6L8 1Z" fill="#E63946" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-1 flex-col gap-1">
                                        <div className="font-body text-xs font-medium uppercase leading-[1.2] text-[#6C6C77]">Issue Reported</div>
                                        <div className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">
                                            {currentIssue}
                                            {values.customer?.questionKeyword && (
                                                <span className="ml-2 inline-block rounded-full bg-[#F3E8FF] px-2 py-0.5 text-xs font-medium text-[#9D4EDD]">
                                                    {values.customer.questionKeyword.replace(/_/g, " ")}
                                                </span>
                                            )}
                                        </div>
                                        <div className="font-body text-xs leading-[1.2] text-[#6C6C77]">Customer rated this area low</div>
                                    </div>
                                </div>
                            )}

                            {/* Responsible Staff Section */}
                            <div className="flex flex-col gap-2">
                                <label className="font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                                    Responsible Staff*
                                </label>
                                <SimpleDropdown
                                    options={staffDropdownOptions}
                                    value={values.staffId}
                                    onChange={(value) => {
                                        setFieldValue("staffId", value, true);
                                        saveActionFormState({ staffId: value });
                                        setFormError(null);
                                    }}
                                    className="w-full"
                                    buttonClassName={`w-full justify-between rounded-lg border px-3 py-2 text-sm font-medium text-[#2D2A32] hover:border-[#9D4EDD] ${
                                        touched.staffId && errors.staffId
                                            ? "border-[#DC2626]"
                                            : "border-[#D1D5DB]"
                                    }`}
                                    menuClassName="z-50"
                                    width="w-full"
                                    align="left"
                                />
                                {touched.staffId && errors.staffId && (
                                    <div className="font-body text-xs leading-[1.4] text-[#DC2626]">{errors.staffId}</div>
                                )}
                                {isStaffError && (
                                    <div className="font-body text-xs leading-[1.4] text-[#DC2626]">Unable to load staff list. Please try again.</div>
                                )}
                                {!isStaffLoading && !isStaffError && !hasStaffOptions && (
                                    <div className="font-body text-xs leading-[1.4] text-[#6C6A73]">
                                        No staff members are currently available for assignment.
                                    </div>
                                )}
                            </div>

                            {/* Comments / Notes Section */}
                            <div className="flex flex-col items-end gap-2">
                                <label htmlFor="comments-textarea" className="w-full font-body text-sm font-semibold leading-[1.4] text-[#2D2A32]">
                                    Comments / Notes <span className="font-normal text-[#6C6A73]">(Optional)</span>
                                </label>
                                <div className="relative w-full">
                                    <textarea
                                        id="comments-textarea"
                                        name="comments"
                                        value={values.comments}
                                        onChange={(e) => {
                                            handleChange(e);
                                            saveActionFormState({ comments: e.target.value });
                                            if (formError) {
                                                setFormError(null);
                                            }
                                        }}
                                        onBlur={handleBlur}
                                        maxLength={300}
                                        placeholder="Add remarks or Click Insights button"
                                        className={`min-h-[120px] max-h-[250px] w-full resize-y rounded-lg border bg-white p-3 pt-8 font-body text-sm leading-[1.4] text-[#2D2A32] transition-colors focus:outline-none placeholder:text-[#ADAEBC] ${
                                            touched.comments && errors.comments
                                                ? "border-[#DC2626] focus:border-[#DC2626]"
                                                : "border-[#D1D5DB] hover:border-[#9D4EDD] focus:border-[#9D4EDD]"
                                        }`}
                                    />
                                    {/* Placeholder Icon/Text for visual consistency within the textarea area */}
                                    <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-base leading-normal text-[#ADAEBC]">
                                            ✏️
                                        </span>
                                    </div>
                                    <div className="absolute bottom-2.5 right-3 font-body text-xs leading-[1.4] text-[#6C6A73]">
                                        {values.comments.length}/300
                                    </div>
                                </div>
                                {touched.comments && errors.comments && (
                                    <div className="w-full font-body text-xs leading-[1.4] text-[#DC2626]">{errors.comments}</div>
                                )}
                                <button
                                    type="button"
                                    onClick={handleGetInsights}
                                    className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#B0A6C2] bg-transparent px-3 py-1.5 font-body text-[13px] font-medium leading-[1.4] text-[#5B2D91] transition-all hover:border-[#5B2D91] hover:bg-[rgba(91,45,145,0.08)]"
                                >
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

                            {formError && (
                                <div className="rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 font-body text-sm text-[#B91C1C]">
                                    {formError}
                                </div>
                            )}

                            {/* Conditionally render the Actionable Insights section */}
                            {showActionableInsights && (
                                <div className="relative -mx-1 mt-4 flex flex-col gap-2.5 rounded-lg border border-[#5B2D91] bg-[#F8F6FF] p-4">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md border-none bg-transparent transition-opacity hover:opacity-70"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9 7H14C15.1046 7 16 7.89543 16 9V14C16 15.1046 15.1046 16 14 16H9C7.89543 16 7 15.1046 7 14V9C7 7.89543 7.89543 7 9 7Z" stroke="#B0A6C2" strokeWidth="1.5" />
                                            <path d="M11 10H14" stroke="#B0A6C2" strokeWidth="1.5" strokeLinecap="round" />
                                            <path d="M11 13H13" stroke="#B0A6C2" strokeWidth="1.5" strokeLinecap="round" />
                                            <path d="M14 7V6C14 4.89543 14.8954 4 16 4H19C20.1046 4 21 4.89543 21 6V12C21 13.1046 20.1046 14 19 14H17" stroke="#B0A6C2" strokeWidth="1.5" />
                                        </svg>
                                    </button>
                                    {showCopiedText && (
                                        <div className="absolute right-4 top-12 font-body text-xs font-medium text-[#7B2CBF]">Copied</div>
                                    )}
                                    <div className="flex items-start gap-3 pr-10">
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F4D0DA] p-1">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M8 1L9.5 6L14.5 7L10.5 10.5L11.5 15.5L8 13L4.5 15.5L5.5 10.5L1.5 7L6.5 6L8 1Z" fill="#E63946" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-1 flex-col gap-1">
                                            <div className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">Actionable Insights</div>
                                            <div className="font-body text-xs font-medium leading-[1.2] text-[#6C6C77]">
                                                Based on the reported issue, do not incur in future.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-2.5 flex flex-col gap-3 pl-1">
                                        <div className="flex items-start gap-2">
                                            <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                                            <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                                                Connect with supervisor for immediate soft skills refresher training
                                            </span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                                            <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                                                Review customer interaction protocols and greeting standards
                                            </span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                                            <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                                                Schedule one-on-one coaching session on professional communication
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Section */}
                        <div className="flex shrink-0 items-center gap-3 border-t border-[rgba(157,78,221,0.2)] bg-white px-5 py-4">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="flex h-11 w-[90px] items-center justify-center rounded-lg border border-[#9D4EDD] bg-transparent font-body text-sm font-semibold leading-[1.2] text-[#5A189A] transition-colors hover:bg-[rgba(90,24,154,0.05)]"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitDisabled}
                                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 font-body text-sm font-semibold leading-[1.4] text-white transition-opacity ${
                                    isSubmitDisabled
                                        ? "cursor-not-allowed border-[#E5E7EB] bg-linear-to-br from-[#9CA3AF] to-[#6B7280] opacity-50"
                                        : "border-[#E5E7EB] bg-linear-to-br from-[#7B2CBF] via-[#7B2CBF] to-[#5A189A] hover:opacity-90"
                                }`}
                            >
                                <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13 6L8 11L3 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>{submitButtonLabel}</span>
                            </button>
                        </div>
                    </Form>
                );
            }}
        </Formik>
    );

    if (isModal) {
        return sidebarContent;
    }

    return <div className="flex min-h-screen items-center justify-center bg-[#2D2A32] p-5">{sidebarContent}</div>;
}