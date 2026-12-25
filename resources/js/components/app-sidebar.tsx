import { Link } from "@inertiajs/react";
import {
    Cog,
    CreditCard,
    FileUser,
    Hospital,
    LayoutGrid,
    Pill,
    SquareUserRound,
    UserCog,
    Users,
    UserSearch,
    WalletCards,
    Workflow,
} from "lucide-react";
import AppLogo from "@/components/app-logo";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import type { NavItem } from "@/types";
import { useTranslation } from "react-i18next";

const mainNavItems: NavItem[] = [
    {
        titleKey: "dashboard",
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const masterDataNavItems: NavItem[] = [
    {
        titleKey: "faskesProfiles",
        href: "/faskes-profiles",
        icon: Hospital,
    },
    {
        titleKey: "permissions",
        href: "/permissions",
        icon: Cog,
    },
    {
        titleKey: "roles",
        href: "/roles",
        icon: UserCog,
    },
    {
        titleKey: "users",
        href: "/users",
        icon: Users,
    },
    {
        titleKey: "employeePositions",
        href: "/employee-positions",
        icon: FileUser,
    },
    {
        titleKey: "employees",
        href: "/employees",
        icon: SquareUserRound,
    },
    {
        titleKey: "patientCategories",
        href: "/patient-categories",
        icon: UserSearch,
    },
    {
        titleKey: "polies",
        href: "/polies",
        icon: Workflow,
    },
    {
        titleKey: "payers",
        href: "/payers",
        icon: CreditCard,
    },
    {
        titleKey: "paymentMethods",
        href: "/payment-methods",
        icon: WalletCards,
    },
    {
        titleKey: "medicines",
        href: "/medicines",
        icon: Pill,
    },
];

export function AppSidebar() {
    const { t } = useTranslation("navigation");

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} header={t("header.platform")} />
                <NavMain
                    items={masterDataNavItems}
                    header={t("header.master")}
                />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
