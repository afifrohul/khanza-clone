import { Head, usePage } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import type { User } from "../types/data";
import { MdOutlineWavingHand } from "react-icons/md";
import { Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import type { SharedData } from "../types";

interface DashboardProps {
    user: User;
}

export default function Dashboard({ user }: DashboardProps) {
    const { locale } = usePage<SharedData>().props;
    const { t } = useTranslation(["dashboard", "navigation"]);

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

    console.log(locale);

    return (
        <>
            <Head title={t("navigation:dashboard")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex gap-4 items-center">
                    <div className="border p-2 flex items-center gap-2 flex-1 bg-card">
                        <MdOutlineWavingHand />
                        <p className="text-sm ">
                            {t("dashboard:greetings")}, {user.name}
                        </p>
                    </div>
                    <div className="flex gap-4 items-center">
                        <div className="border p-2 flex items-center gap-2 justify-center bg-card">
                            <Calendar className="w-4 h-4" />
                            {locale == "id" ? (
                                <p className="font-mono text-sm text-muted-foreground">
                                    {format(new Date(), "eeee, dd MMMM yyyy", {
                                        locale: id,
                                    })}
                                </p>
                            ) : (
                                <p className="font-mono text-sm text-muted-foreground">
                                    {format(new Date(), "eeee, dd MMMM yyyy")}
                                </p>
                            )}
                        </div>
                        <div className="border p-2 flex items-center gap-2 justify-center bg-card">
                            <Clock className="w-4 h-4" />
                            <p className="font-mono text-sm text-muted-foreground">
                                {formatTime(time)} (UTC +07.00)
                            </p>
                        </div>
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
