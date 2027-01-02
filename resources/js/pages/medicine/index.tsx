import { Head } from "@inertiajs/react";
import type { Medicine, Pagination } from "../../types/data";
import { useTranslation } from "react-i18next";
import TableMedicine from "./partials/tableMedicine";

interface MedicineIndexProps {
    medicines: Pagination<Medicine>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ medicines, filters }: MedicineIndexProps) {
    const { t } = useTranslation("resources/medicine");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TableMedicine
                        paginationData={medicines}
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
            title: "resources/medicine:pages.index.title",
            href: "/medicines",
        },
    ],
};
