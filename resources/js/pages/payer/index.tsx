import { Head } from "@inertiajs/react";
import type { Pagination, Payer } from "../../types/data";
import { useTranslation } from "react-i18next";
import TablePayer from "./partials/tablePayer";

interface PayerIndexProps {
    payers: Pagination<Payer>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ payers, filters }: PayerIndexProps) {
    const { t } = useTranslation("resources/payer");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TablePayer paginationData={payers} filters={filters} />
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "resources/payer:pages.index.title",
            href: "/payers",
        },
    ],
};
