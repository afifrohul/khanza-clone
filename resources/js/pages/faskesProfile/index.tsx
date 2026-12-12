import { Head } from "@inertiajs/react";
import type { FaskesProfile } from "../../types/data";
import EditButton from "../../components/button/edit-button";

interface FaskesProfileIndexProps {
    faskes_profile: FaskesProfile;
}

export default function Index({ faskes_profile }: FaskesProfileIndexProps) {
    return (
        <>
            <Head title="Faskes Profile" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <div className="flex justify-between">
                        <div>
                            <img
                                src={`/assets/${faskes_profile.logo}`}
                                alt="image"
                                className="h-20 border p-2"
                            />
                            <div className="text-sm mt-4">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Nama Faskes:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.nama_faskes}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Alamat:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.alamat}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Kota:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.kota}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Provinsi:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.provinsi}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                No Telpon:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.no_telp}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Email:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.email}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Kode Faskes BPJS:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.kode_faskes_bpjs
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                Kode Faskes Kemenkes:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.kode_faskes_kemenkes
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground w-64">
                                                IHS Organization ID:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.ihs_organization_id
                                                }
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <EditButton
                            url={`/faskes-profiles/${faskes_profile.id}/edit`}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "Faskes Profile",
            href: "/faskes-profiles",
        },
    ],
};
