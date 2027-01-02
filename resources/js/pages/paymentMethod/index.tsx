import { Head } from "@inertiajs/react";
import type { Pagination, PaymentMethod } from "../../types/data";
import { useTranslation } from "react-i18next";
import TablePaymentMethod from "./partials/tablePaymentMethod";

interface PaymentMethodIndexProps {
    payment_methods: Pagination<PaymentMethod>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({
    payment_methods,
    filters,
}: PaymentMethodIndexProps) {
    const { t } = useTranslation("resources/paymentMethod");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TablePaymentMethod
                        paginationData={payment_methods}
                        filters={filters}
                    />
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "resources/paymentMethod:pages.index.title",
            href: "/payment-method",
        },
    ],
};
