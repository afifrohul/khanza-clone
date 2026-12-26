import { Head, usePage } from "@inertiajs/react";
import { PlaceholderPattern } from "@/components/ui/placeholder-pattern";
import { dashboard } from "@/routes";
import { Button } from "../components/ui/button";
import type { SharedData } from "../types";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import type { User } from "../types/data";
import { MdOutlineWavingHand } from "react-icons/md";
import { Clock } from "lucide-react";

interface DashboardProps {
    user: User;
}

export default function Dashboard({ user }: DashboardProps) {
    const { locale } = usePage<SharedData>().props;
    const { t, i18n } = useTranslation(["common", "navigation"]);

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // Update the time every second
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        // Cleanup interval on component unmount
        return () => clearInterval(intervalId);
    }, []);
    const formatTime = (date: Date) => {
        const hours = date.getHours().toString().padStart(2, "0");
        const minutes = date.getMinutes().toString().padStart(2, "0");
        const seconds = date.getSeconds().toString().padStart(2, "0");
        return `${hours}.${minutes}.${seconds}`;
    };

    return (
        <>
            <Head title={t("navigation:dashboard")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid grid-cols-2 gap-4 items-center">
                    <div className="border p-2 flex items-center gap-2 justify-center">
                        <MdOutlineWavingHand />
                        <p className="text-sm ">
                            Welcome to dashboard! Good to se you, {user.name}
                        </p>
                    </div>
                    <div className="border p-2 flex items-center gap-2 justify-center">
                         <Clock className="w-4 h-4"/>
                        <p className="font-mono text-sm text-muted-foreground">
                            {formatTime(time)} (UTC +07.00)
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: "navigation:dashboard",
            href: dashboard(),
        },
    ],
};
