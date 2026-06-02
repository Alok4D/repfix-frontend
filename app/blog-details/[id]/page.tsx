"use client";

import { useParams } from "next/navigation";
import ReputationManagementCardDetails from "../ReputationManagementCardDetails";

const ReputationDetails = () => {
    const params = useParams();
    const id = params?.id as string;

    return (
        <div>
            <ReputationManagementCardDetails id={id} />
        </div>
    );
};

export default ReputationDetails;
