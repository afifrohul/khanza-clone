import { Head } from "@inertiajs/react";
import type { Pagination, Role } from "../../types/data";
import { useTranslation } from "react-i18next";
import TablePayer from "./partials/tableRole";

interface RoleIndexProps {
    roles: Pagination<Role>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ roles, filters }: RoleIndexProps) {
    const { t } = useTranslation("resources/role");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TablePayer paginationData={roles} filters={filters} />
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "resources/role:pages.index.title",
            href: "/roles",
        },
    ],
};
