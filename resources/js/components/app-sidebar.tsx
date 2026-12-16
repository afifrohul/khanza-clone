import { Link } from '@inertiajs/react';
import {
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
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dasbor',
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const masterDataNavItems: NavItem[] = [
    {
        title: 'Profil Faskes',
        href: '/faskes-profiles',
        icon: Hospital,
    },
    {
        title: 'Peran & Hak Akses',
        href: '/role-permissions',
        icon: UserCog,
    },
    {
        title: 'Pengguna',
        href: '/users',
        icon: Users,
    },
    {
        title: 'Jabatan Pegawai',
        href: '/employee-positions',
        icon: FileUser,
    },
    {
        title: 'Pegawai',
        href: '/employees',
        icon: SquareUserRound,
    },
    {
        title: 'Kategori Pasien',
        href: '/patien-categories',
        icon: UserSearch,
    },
    {
        title: 'Poli',
        href: '/polies',
        icon: Workflow,
    },
    {
        title: 'Penjamin',
        href: '/payers',
        icon: CreditCard,
    },
    {
        title: 'Metode Pembayaran',
        href: '/payment-method',
        icon: WalletCards,
    },
    {
        title: 'Obat',
        href: '/medicines',
        icon: Pill,
    },
];

export function AppSidebar() {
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
                <NavMain items={mainNavItems} header="Platform" />
                <NavMain items={masterDataNavItems} header="Data Master" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
