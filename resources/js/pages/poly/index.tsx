import { Head } from "@inertiajs/react";
import type { Pagination, Poly } from "../../types/data";
import TablePoly from "./partials/tablePoly";
import { useTranslation } from "react-i18next";

interface PolyIndexProps {
    polies: Pagination<Poly>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ polies, filters }: PolyIndexProps) {
    const { t } = useTranslation("resources/poly");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <TablePoly paginationData={polies} filters={filters} />
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "resources/employeePosition:pages.index.title",
            href: "/employee-positions",
        },
    ],
};
