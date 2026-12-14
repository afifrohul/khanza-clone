import { tableFeatures, type ColumnDef } from "@tanstack/react-table";
import type { Pagination, User } from "../../../types/data";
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
import { Search } from "lucide-react";

interface TableUserProps {
    paginationData: Pagination<User>;
    filters: {
        search: string;
        perPage: number;
    };
}

const features = tableFeatures({});

export default function TableUser({ paginationData, filters }: TableUserProps) {
    const data = paginationData?.data;

    const [search, setSearch] = useState(filters.search);
    const debouncedSearch = useDebouncedCallback((value: string) => {
        applyFilter(perPage, value);
    }, 1000);
    const [perPage, setPerPage] = useState(String(filters.perPage));

    const applyFilter = (perPage: string, search: string) => {
        router.get(
            "/users",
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

    const columns: ColumnDef<typeof features, User>[] = [
        {
            id: "number",
            header: "#",
            cell: ({ row }) =>
                paginationData.from !== null
                    ? paginationData.from + row.index
                    : "-",
        },
        {
            accessorKey: "name",
            header: "Nama",
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "email",
            header: "Email",
            cell: (info) => info.getValue(),
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-start gap-2">
                    <EditButton url={`/users/${row.original.id}/edit`} />
                    <DeleteButton
                        url={`/users/${row.original.id}`}
                        confirmMessage="Apa anda yakin menghapus pengguna ini?"
                    />
                </div>
            ),
        },
    ];
    return (
        <div className="flex flex-col gap-4 border p-4">
            <div className="flex items-center justify-between">
                <p className="font-medium">User Data</p>
                <div className="flex items-center gap-4">
                    <InputGroup className="max-w-xs">
                        <InputGroupInput
                            placeholder="Cari berdasarkan nama..."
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
                        onClick={() => router.get("/employee-positions/create")}
                    >
                        Create New User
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
