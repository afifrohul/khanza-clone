import { Head } from "@inertiajs/react";
import type { EmployeePosition, Pagination } from "../../types/data";
import TableEmployeePosition from "./partials/tableEmployeePosition";
import { useTranslation } from "react-i18next";

interface EmployeePositionIndexProps {
    employee_positions: Pagination<EmployeePosition>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({
    employee_positions,
    filters,
}: EmployeePositionIndexProps) {
    const { t } = useTranslation("resources/employeePosition");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TableEmployeePosition
                        paginationData={employee_positions}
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
            title: "resources/employeePosition:pages.index.title",
            href: "/employee-positions",
        },
    ],
};
