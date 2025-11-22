import * as Yup from "yup";

export const actionFormValidationSchema = Yup.object().shape({
    customer: Yup.object()
        .shape({
            customer: Yup.string().required("Customer name is required"),
            rating: Yup.number().required("Customer rating is required"),
        })
        .nullable()
        .required("Please select a customer."),
    staffId: Yup.string().required("Please select a responsible staff member.").min(1, "Please select a responsible staff member."),
    comments: Yup.string().required("Please enter a comment.").max(300, "Comments cannot exceed 300 characters"),
});

export type ActionFormValues = {
    customer: {
        customer: string;
        rating: number;
    } | null;
    staffId: string;
    comments: string;
};

