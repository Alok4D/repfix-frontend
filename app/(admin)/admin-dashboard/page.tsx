import { Overview } from "./_components/Overview";
import { ServicePerformance } from "./_components/ServicePerformance";
import { RecentActivity } from "./_components/RecentActivity";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-10 pb-10">
            <Overview />
            <ServicePerformance />
            <RecentActivity />
        </div>
    );
}
