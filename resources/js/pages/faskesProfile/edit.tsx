import { Head } from "@inertiajs/react";
import type { FaskesProfile } from "../../types/data";
import EditButton from "../../components/button/edit-button";
import { Separator } from "../../components/ui/separator";
import { FormFaskesProfile } from "./partials/formFaskesProfile";

interface FaskesProfileEditProps {
    faskes_profile: FaskesProfile;
}

export default function Edit({ faskes_profile }: FaskesProfileEditProps) {
    return (
        <>
            <Head title="Faskes Profile" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <div>
                        <p className="font-medium">
                            Edit Faskes Profile
                        </p>
                        <Separator className="my-4" />
                        <FormFaskesProfile
                            initialData={faskes_profile}
                            submitUrl={`/faskes-profiles/${faskes_profile.id}`}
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
            title: "Faskes Profile",
            href: "/faskes-profiles/edit",
        },
    ],
};
