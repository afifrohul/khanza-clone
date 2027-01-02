import { Head } from "@inertiajs/react";
import type { Pagination, Permission } from "../../types/data";
import { useTranslation } from "react-i18next";
import TablePermission from "./partials/tablePermission";

interface PermissionIndexProps {
    permissions: Pagination<Permission>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ permissions, filters }: PermissionIndexProps) {
    const { t } = useTranslation("resources/permission");

    return (
        <>
            <Head title={t("name")} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TablePermission
                        paginationData={permissions}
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
            title: "resources/permission:pages.index.title",
            href: "/permissions",
        },
    ],
};
