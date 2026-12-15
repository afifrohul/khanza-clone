import { Head } from "@inertiajs/react";
import TableEmployeePosition from "./partials/tableUser";
import type { Pagination, User } from "../../types/data";

interface UserIndexProps {
    users: Pagination<User>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ users, filters }: UserIndexProps) {
    return (
        <>
            <Head title="Employee Position" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <TableEmployeePosition
                        paginationData={users}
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
