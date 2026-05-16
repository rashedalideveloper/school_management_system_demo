import Sidebar from "./Sidebar";
import {
    LayoutDashboard,
    Users,
    UserCog,
    CalendarDays,
    Building2,
    BedDouble,
    Activity,
    ShieldPlus,
    FlaskConical,
    Pill,
    FileText,
    Wallet,
    HeartPulse,
    Ambulance,
    Droplets,
    Stethoscope,
    BarChart3,
    Bell,
    MessageSquare,
    Settings,
} from "lucide-react";

import {
    UtensilsCrossed,
    ShoppingCart,
    Table,
    Package,
    Truck,
    ChefHat,
    Percent,
} from "lucide-react";

import {
    ClipboardCheck,
    Sparkles,
    Shirt,
    PartyPopper,
    Bus,
    Shield,
} from "lucide-react";

const hospitalAdminSidebar = [
    { title: "Dashboard", icon: LayoutDashboard },
    { title: "Patients", icon: Users },
    { title: "Doctors", icon: Stethoscope },
    { title: "Staff", icon: UserCog },
    { title: "Appointments", icon: CalendarDays },
    { title: "Departments", icon: Building2 },
    { title: "Bed & Ward", icon: BedDouble },
    { title: "OPD", icon: Activity },
    { title: "IPD", icon: ShieldPlus },
    { title: "Emergency", icon: Ambulance },
    { title: "Laboratory", icon: FlaskConical },
    { title: "Pharmacy", icon: Pill },
    { title: "Prescriptions", icon: FileText },
    { title: "Billing", icon: Wallet },
    { title: "Insurance", icon: HeartPulse },
    { title: "Blood Bank", icon: Droplets },
    { title: "Surgeries", icon: Stethoscope },
    { title: "Reports", icon: BarChart3 },
    { title: "Notices", icon: Bell },
    { title: "Messages", icon: MessageSquare },
    { title: "Settings", icon: Settings },
];


const hotelAdminSidebar = [
    { title: "Dashboard", icon: LayoutDashboard },
    { title: "Rooms", icon: BedDouble },
    { title: "Bookings", icon: CalendarDays },
    { title: "Guests", icon: Users },
    { title: "Staff", icon: UserCog },
    { title: "Reception", icon: ClipboardCheck },
    { title: "Housekeeping", icon: Sparkles },
    { title: "Restaurant", icon: UtensilsCrossed },
    { title: "Billing", icon: Wallet },
    { title: "Inventory", icon: Package },
    { title: "Laundry", icon: Shirt },
    { title: "Events", icon: PartyPopper },
    { title: "Transport", icon: Bus },
    { title: "Reviews", icon: MessageSquare },
    { title: "Reports", icon: BarChart3 },
    { title: "Notifications", icon: Bell },
    { title: "Security", icon: Shield },
    { title: "Settings", icon: Settings },
];

const restaurantAdminSidebar = [
    { title: "Dashboard", icon: LayoutDashboard },
    { title: "Menu", icon: UtensilsCrossed },
    { title: "Orders", icon: ShoppingCart },
    { title: "Tables", icon: Table },
    { title: "Reservations", icon: CalendarDays },
    { title: "Staff", icon: Users },
    { title: "Customers", icon: Users },
    { title: "Inventory", icon: Package },
    { title: "Suppliers", icon: Truck },
    { title: "Billing", icon: Wallet },
    { title: "Kitchen", icon: ChefHat },
    { title: "Delivery", icon: Truck },
    { title: "Reports", icon: BarChart3 },
    { title: "Coupons", icon: Percent },
    { title: "Notifications", icon: Bell },
    { title: "Messages", icon: MessageSquare },
    { title: "Settings", icon: Settings },
];

export const App = () => {
    return (
        <div className="flex gap-6 bg-gray-100 p-6">
            <Sidebar
                menu={hospitalAdminSidebar}
                title="Hospital Admin"
            />

            <Sidebar
                menu={restaurantAdminSidebar}
                title="Restaurant Admin"
            />

            <Sidebar
                menu={hotelAdminSidebar}
                title="Hotel Admin"
            />
        </div>
    );
}