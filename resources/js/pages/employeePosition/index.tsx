import { Head } from "@inertiajs/react";
import EditButton from "../../components/button/edit-button";
import type { EmployeePosition, Pagination } from "../../types/data";
import TableEmployeePosition from "./partials/tableEmployeePosition";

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
    return (
        <>
            <Head title="Faskes Profile" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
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
            title: "Employee Position",
            href: "/employee-positions",
        },
    ],
};
