import { tableFeatures, type ColumnDef } from "@tanstack/react-table";
import type { Pagination, Permission, Role } from "../../../types/data";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { router, usePage } from "@inertiajs/react";
import EditButton from "../../../components/button/edit-button";
import DeleteButton from "../../../components/button/delete-button";
import DataTable from "../../../components/data-table";
import { Button } from "../../../components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "../../../components/ui/input-group";
import {
    Cog,
    FilePen,
    Hash,
    PenLine,
    Search,
    SquareMousePointer,
    SquarePlus,
} from "lucide-react";
import { Separator } from "../../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import type { SharedData } from "../../../types";
import { id } from "date-fns/locale";

interface TableRoleProps {
    paginationData: Pagination<Role>;
    filters: {
        search: string;
        perPage: number;
    };
}

const features = tableFeatures({});

export default function TablePayer({
    paginationData,
    filters,
}: TableRoleProps) {
    const { locale } = usePage<SharedData>().props;
    const data = paginationData?.data;

    const [search, setSearch] = useState(filters.search);
    const debouncedSearch = useDebouncedCallback((value: string) => {
        applyFilter(perPage, value);
    }, 1000);
    const perPage = String(filters.perPage);

    const applyFilter = (perPage: string, search: string) => {
        router.get(
            "/roles",
            {
                page: 1,
                perPage: Number(perPage),
                search: search,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const { t } = useTranslation("resources/role");

    console.log(data);

    const columns: ColumnDef<typeof features, Role>[] = [
        {
            id: "number",
            header: () => (
                <div className="flex items-center gap-1">
                    <Hash className="w-4 h-4" />
                    <p>No.</p>
                </div>
            ),
            cell: ({ row }) =>
                paginationData.from !== null
                    ? paginationData.from + row.index
                    : "-",
        },
        {
            accessorKey: "name",
            header: () => (
                <div className="flex items-center gap-1">
                    <FilePen className="w-4 h-4" />
                    <p>{t("columns.name")}</p>
                </div>
            ),
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "permissions",
            header: () => (
                <div className="flex items-center gap-1">
                    <Cog className="w-4 h-4" />
                    <p>{t("columns.permission")}</p>
                </div>
            ),
            cell: ({ row }) => (
                <div>
                    {row.original.name === "Superadmin"
                        ? t("superadmin")
                        : null}
                    {row.original.permissions?.map((item) => (
                        <p key={item}>{item}</p>
                    ))}
                </div>
            ),
        },
        {
            accessorKey: "created_at",
            header: () => (
                <div className="flex items-center gap-1">
                    <SquarePlus className="w-4 h-4" />
                    <p>{t("columns.created_at")}</p>
                </div>
            ),
            cell: (info) =>
                locale == "id"
                    ? format(
                          info.getValue() as Date,
                          "dd MMMM yyyy - HH.mm.ss",
                          { locale: id },
                      )
                    : format(
                          info.getValue() as Date,
                          "dd MMMM yyyy - HH.mm.ss",
                      ),
        },
        {
            accessorKey: "updated_at",
            header: () => (
                <div className="flex items-center gap-1">
                    <PenLine className="w-4 h-4" />
                    <p>{t("columns.updated_at")}</p>
                </div>
            ),
            cell: (info) =>
                format(info.getValue() as Date, "dd MMMM yyyy - HH.mm.ss"),
        },
        {
            id: "actions",
            header: () => (
                <div className="flex items-center gap-1">
                    <SquareMousePointer className="w-4 h-4" />
                    <p>{t("columns.action")}</p>
                </div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-start gap-2">
                    <EditButton url={`/roles/${row.original.id}/edit`} />
                    <DeleteButton url={`/roles/${row.original.id}`} />
                </div>
            ),
        },
    ];
    return (
        <div className="flex flex-col gap-4 border p-4">
            <div className="flex flex-col gap-4">
                <div className="space-y-0.5">
                    <p className="font-medium">{t("pages.index.title")}</p>
                    <p className="text-xs text-muted-foreground">
                        {t("pages.index.description")}
                    </p>
                </div>
                <Separator />
                <div className="flex items-center gap-4 justify-between w-full">
                    <InputGroup className="max-w-xs">
                        <InputGroupInput
                            placeholder={t("pages.index.searchPlaceholder")}
                            className="w-64"
                            onChange={(e) => {
                                const value = e.target.value;

                                setSearch(value);
                                debouncedSearch(value);
                            }}
                            value={search}
                        />
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                    </InputGroup>
                    <Button
                        size="sm"
                        onClick={() => router.get("/roles/create")}
                    >
                        {t("pages.create.title")}
                    </Button>
                </div>
            </div>
            <div className="mx-auto flex w-full flex-col gap-4">
                <DataTable
                    options={{
                        features,
                        columns,
                        data,
                    }}
                    pagination={paginationData}
                    onPaginationChange={{
                        page: (url: string) => router.get(url),
                        perPage: (value: number) =>
                            applyFilter(String(value), search),
                    }}
                />
            </div>
        </div>
    );
}
