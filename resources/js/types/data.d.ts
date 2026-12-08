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
