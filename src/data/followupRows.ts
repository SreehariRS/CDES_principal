export type FollowupEntry = {
    initials: string;
    color: string;
    customer: string;
    phone: string;
    supervisor: string;
    rating: number;
    issue: string;
};

export const followupRows: FollowupEntry[] = [
    {
        initials: "RS",
        color: "bg-[#FFE5E8] text-[#E63946]",
        customer: "Rajesh Sharma",
        phone: "+91 98765 43210",
        supervisor: "Aneesh Kannur",
        rating: 4,
        issue: "Bill Explanation",
    },
    {
        initials: "AP",
        color: "bg-[#FFF7E6] text-[#EFB700]",
        customer: "Anita Patel",
        phone: "+91 87654 32109",
        supervisor: "Rajesh Kamath",
        rating: 5,
        issue: "Complaint Resolution",
    },
    {
        initials: "SK",
        color: "bg-[#E8F9EE] text-[#3CB371]",
        customer: "Suresh Kumar",
        phone: "+91 76543 21098",
        supervisor: "Vinesh P",
        rating: 5,
        issue: "Clean & Finish",
    },
    {
        initials: "DM",
        color: "bg-[#FFE5E8] text-[#E63946]",
        customer: "Divya Menon",
        phone: "+91 95432 10987",
        supervisor: "Arun Pillai",
        rating: 5,
        issue: "Supervisor Courtesy",
    },
    {
        initials: "KR",
        color: "bg-[#FFF7E6] text-[#EFB700]",
        customer: "Krishna Reddy",
        phone: "+91 88765 43219",
        supervisor: "Pradeep Kumar",
        rating: 4,
        issue: "You Recommend Us?",
    },
       {
        initials: "DhM",
        color: "bg-[#FFE5E8] text-[#E63946]",
        customer: "Divya Menon",
        phone: "+91 95432 10987",
        supervisor: "Arun Pillai",
        rating: 5,
        issue: "Supervisor Courtesy",
    },
    {
        initials: "KRh",
        color: "bg-[#FFF7E6] text-[#EFB700]",
        customer: "Krishna Reddy",
        phone: "+91 88765 43219",
        supervisor: "Pradeep Kumar",
        rating: 4,
        issue: "You Recommend Us?",
    },
    
    
];

export function getIssueForCustomer(name: string | null | undefined) {
    if (!name) {
        return null;
    }
    return followupRows.find((entry) => entry.customer === name)?.issue ?? null;
}

