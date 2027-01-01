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

export type Permission = {
    id: number;
    name: string;

    created_at?: string;
    updated_at?: string;
};

export type Role = {
    id: number;
    name: string;

    permissions: Permission[];

    created_at?: string;
    updated_at?: string;
};

export type User = {
    id: number;
    name: string;
    email: string;
    password: string;

    employee?: Employee;
    roles: Role[];

    created_at?: string;
    updated_at?: string;
};

export type EmployeePosition = {
    id: number;
    nama_posisi: string;

    created_at?: string;
    updated_at?: string;
};

export type EmployeeMedicalPersonnel = {
    id: number;
    employee_id: string;
    nip: string;
    nik: string;
    no_str: string;
    no_sip: string;
    kode_dpjp_bpjs: string;
    ihs_practitioner_id: string;

    employee: Employee;

    created_at?: string;
    updated_at?: string;
};

export type Employee = {
    id: number;

    user_id: number;
    employee_position_id: number;
    gelar_depan: string;
    gelar_belakang: string;
    no_telp: string;
    alamat: string;
    jenis_kelamin: string;
    is_active: boolean | number;

    user: User;
    employee_position: EmployeePosition;
    employee_medical_personnel: EmployeeMedicalPersonnel;

    created_at?: string;
    updated_at?: string;
};

export type PatientCategory = {
    id: number;
    name: string;

    created_at?: string;
    updated_at?: string;
};

export type Poly = {
    id: number;
    kode_unit: string;
    nama_unit: string;
    deskripsi: string;

    is_active: boolean | number;

    created_at?: string;
    updated_at?: string;
};

export type PaymentMethod = {
    id: number;
    name: string;

    created_at?: string;
    updated_at?: string;
};

export type Payer = {
    id: number;
    name: string;

    created_at?: string;
    updated_at?: string;
};

export type Medicine = {
    id: number;
    name: string;
    unit: string;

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
