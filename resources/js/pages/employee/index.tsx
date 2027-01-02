import { Head } from "@inertiajs/react";
import type { Employee, Pagination } from "../../types/data";
import TableEmployee from "./partials/tableEmployee";
import { useTranslation } from "react-i18next";

interface EmployeeIndexProps {
    employee: Pagination<Employee>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ employee, filters }: EmployeeIndexProps) {
    const { t } = useTranslation("resources/employee");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TableEmployee
                        paginationData={employee}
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
            title: "resources/employee:pages.index.title",
            href: "/employees",
        },
    ],
};
