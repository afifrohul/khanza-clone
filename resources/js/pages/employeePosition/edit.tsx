import { Head } from '@inertiajs/react';
import type { EmployeePosition } from '../../types/data';
import { Separator } from '../../components/ui/separator';
import { FormEmployeePosition } from './partials/formEmployeePosition';

interface EmployeePositionEditProps {
    employee_position: EmployeePosition;
}

export default function Edit({ employee_position }: EmployeePositionEditProps) {
    return (
        <>
            <Head title="Ubah Jabatan Pegawai" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <div>
                        <p className="font-medium">Ubah Jabatan Pegawai</p>
                        <Separator className="my-4" />
                        <FormEmployeePosition
                            initialData={employee_position}
                            submitUrl={`/employee-positions/${employee_position.id}`}
                            method="put"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Ubah Jabatan Pegawai',
            href: '/employee-positions/edit',
        },
    ],
};
