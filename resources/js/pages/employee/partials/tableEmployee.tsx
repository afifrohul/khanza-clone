import { tableFeatures, type ColumnDef } from "@tanstack/react-table";
import type {
    Employee,
    EmployeePosition,
    Pagination,
} from "../../../types/data";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { router } from "@inertiajs/react";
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
    Hash,
    MapPinHouse,
    Mars,
    Phone,
    Search,
    ShieldCheck,
    SquareMousePointer,
    UserCircle,
    Venus,
    VenusAndMars,
} from "lucide-react";
import { Separator } from "../../../components/ui/separator";
import { useTranslation } from "react-i18next";
import SubtleBadge from "../../../components/subtle-badge";
import { FaCircle } from "react-icons/fa";

interface TableEmployeeProps {
    paginationData: Pagination<Employee>;
    filters: {
        search: string;
        perPage: number;
    };
}

const features = tableFeatures({});

export default function TableEmployee({
    paginationData,
    filters,
}: TableEmployeeProps) {
    const data = paginationData?.data;

    const [search, setSearch] = useState(filters.search);
    const debouncedSearch = useDebouncedCallback((value: string) => {
        applyFilter(perPage, value);
    }, 1000);
    const perPage = String(filters.perPage);

    const applyFilter = (perPage: string, search: string) => {
        router.get(
            "/employees",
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

    const { t } = useTranslation("resources/employee");

    const columns: ColumnDef<typeof features, Employee>[] = [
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
            accessorKey: "nama",
            header: () => (
                <div className="flex items-center gap-1">
                    <UserCircle className="w-4 h-4" />
                    <p>{t("columns.nama")}</p>
                </div>
            ),
            cell: ({ row }) => {
                return (
                    <div className="flex gap-2">
                        {row.original.gelar_depan} {row.original.user?.name}
                        {""}
                        {row.original.gelar_belakang}
                    </div>
                );
            },
        },
        {
            accessorKey: "jabatan",
            header: () => (
                <div className="flex items-center gap-1">
                    <Cog className="w-4 h-4" />
                    <p>{t("columns.jabatan")}</p>
                </div>
            ),
            cell: ({ row }) => {
                return (
                    <div className="flex gap-2">
                        {row.original.employee_position?.nama_posisi}
                    </div>
                );
            },
        },
        {
            accessorKey: "no_telp",
            header: () => (
                <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <p>{t("columns.no_telp")}</p>
                </div>
            ),
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "alamat",
            header: () => (
                <div className="flex items-center gap-1">
                    <MapPinHouse className="w-4 h-4" />
                    <p>{t("columns.alamat")}</p>
                </div>
            ),
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "jenis_kelamin",
            header: () => (
                <div className="flex items-center gap-1">
                    <VenusAndMars className="w-4 h-4" />
                    <p>{t("columns.jenis_kelamin.name")}</p>
                </div>
            ),
            cell: ({ row }) =>
                row.original.jenis_kelamin === "L" ? (
                    <SubtleBadge
                        color="sky"
                        label={t("columns.jenis_kelamin.value.L")}
                        icon={<Mars className="h-3 w-3" />}
                    />
                ) : (
                    <SubtleBadge
                        color="pink"
                        label={t("columns.jenis_kelamin.value.P")}
                        icon={<Venus className="h-3 w-3" />}
                    />
                ),
        },
        {
            accessorKey: "is_active",
            header: () => (
                <div className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <p>{t("columns.is_active.name")}</p>
                </div>
            ),
            cell: ({ row }) =>
                row.original.is_active === 1 ? (
                    <SubtleBadge
                        color="teal"
                        label={t("columns.is_active.value.1")}
                        icon={<FaCircle className="h-1.5 w-1.5" />}
                    />
                ) : (
                    <SubtleBadge
                        color="rose"
                        label={t("columns.is_active.value.0")}
                        icon={<FaCircle className="h-1.5 w-1.5" />}
                    />
                ),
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
                    <EditButton
                        url={`/employees/${row.original.id}/edit`}
                    />
                    <DeleteButton
                        url={`/employees/${row.original.id}`}
                    />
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
                        onClick={() => router.get("/employees/create")}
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
