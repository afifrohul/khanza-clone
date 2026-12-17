import { tableFeatures, type ColumnDef } from "@tanstack/react-table";
import type { Pagination, User } from "../../../types/data";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { router } from "@inertiajs/react";
import DataTable from "../../../components/data-table";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "../../../components/ui/input-group";
import {
    AtSign,
    CaseSensitive,
    Hash,
    Search,
    SquareMousePointer,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Separator } from "../../../components/ui/separator";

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
    const perPage = String(filters.perPage);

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
                    <CaseSensitive className="w-4 h-4" />
                    <p>Nama</p>
                </div>
            ),
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "email",
            header: () => (
                <div className="flex items-center gap-1">
                    <AtSign className="w-4 h-4" />
                    <p>Email</p>
                </div>
            ),
            cell: (info) => info.getValue(),
        },
        {
            id: "actions",
            header: () => (
                <div className="flex items-center gap-1">
                    <SquareMousePointer className="w-4 h-4" />
                    <p>Aksi</p>
                </div>
            ),
            cell: () => (
                <div className="flex justify-start gap-2">
                    {/* <EditButton url={`/users/${row.original.id}/edit`} />
                    <DeleteButton
                        url={`/users/${row.original.id}`}
                        confirmMessage="Apakah Anda yakin ingin menghapus pengguna ini?"
                    /> */}
                </div>
            ),
        },
    ];
    return (
        <div className="flex flex-col gap-4 border p-4">
            <div className="flex flex-col gap-4">
                <p className="font-medium">Daftar Pengguna</p>
                <Separator />
                <div className="flex items-center gap-4 justify-between w-full">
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
                        onClick={() => router.get("/users/create")}
                    >
                        Tambah Pengguna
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
