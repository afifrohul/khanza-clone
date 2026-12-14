export type FaskesProfile = {
    id: number;
    email: string;
    nama_faskes: string;
    kode_faskes_bpjs?: string;
    kode_faskes_kemenkes?: string;
    ihs_organization_id?: string;
    alamat: string;
    kota: string;
    provinsi: string;
    no_telp: string;
    logo?: string;

    created_at?: string;
    updated_at?: string;
};

export type User = {
    id: number;
    name: string;
    email: string;

    created_at?: string;
    updated_at?: string;
};

export type EmployeePosition = {
    id: number;
    nama_posisi: string;

    created_at?: string;
    updated_at?: string;
};

export interface Pagination<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    first_page_url: string;
    last_page_url: string;
    next_page_url: string | null;
    prev_page_url: string | null;
}
