import { Head } from "@inertiajs/react";
import type { Pagination, PatientCategory } from "../../types/data";
import { useTranslation } from "react-i18next";
import TablePatientCategory from "./partials/tablePatientCategory";

interface PatientCategoryIndexProps {
    patient_categories: Pagination<PatientCategory>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({
    patient_categories,
    filters,
}: PatientCategoryIndexProps) {
    const { t } = useTranslation("resources/patientCategory");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TablePatientCategory
                        paginationData={patient_categories}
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
            title: "resources/patientCategory:pages.index.title",
            href: "/patient-categories",
        },
    ],
};
