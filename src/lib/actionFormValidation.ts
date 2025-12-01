import * as Yup from "yup";

import type { CustomerOption } from "@/components/micropages/CustomerDropdown";

export const actionFormValidationSchema = Yup.object().shape({
    customer: Yup.object()
        .shape({
            id: Yup.string().required("Unable to identify the selected customer."),
            customer: Yup.string().required("Customer name is required"),
            rating: Yup.number().required("Customer rating is required"),
        })
        .nullable()
        .required("Please select a customer."),
    staffId: Yup.string().required("Please select a responsible staff member.").min(1, "Please select a responsible staff member."),
    comments: Yup.string().max(300, "Comments cannot exceed 300 characters"),
});

export type ActionFormValues = {
    customer: CustomerOption | null;
    staffId: string;
    comments: string;
};

