
import { StatsOverview } from "@/components/StatsOverview";
import { ProgressChart } from "@/components/ProgressChart";
import { RecentWorkouts } from "@/components/RecentWorkouts";
import { PersonalRecords } from "@/components/PersonalRecords";

const Index = () => {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Fitness Dashboard</h1>
          <p className="text-muted-foreground">
            Track your progress and achieve your fitness goals
          </p>
        </div>
        
        <div className="space-y-6">
          <StatsOverview />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <ProgressChart />
              <RecentWorkouts />
            </div>
            <PersonalRecords />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
