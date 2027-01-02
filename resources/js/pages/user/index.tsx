import { Head } from "@inertiajs/react";
import TableUser from "./partials/tableUser";
import type { Pagination, User } from "../../types/data";
import { useTranslation } from "react-i18next";

interface UserIndexProps {
    users: Pagination<User>;
    filters: {
        search: string;
        perPage: number;
    };
}

export default function Index({ users, filters }: UserIndexProps) {
    const { t } = useTranslation("resources/user");
    return (
        <>
            <Head title={t("name")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <TableUser paginationData={users} filters={filters} />
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "resources/user:pages.index.title",
            href: "/users",
        },
    ],
};
