
import { Card } from "@/components/ui/card";
import { TrendingUp, Activity, ChartLine } from "lucide-react";

export const StatsOverview = () => {
  const stats = [
    {
      title: "Total Workouts",
      value: "24",
      change: "+12%",
      icon: Activity,
    },
    {
      title: "Current Streak",
      value: "7 days",
      change: "+3",
      icon: TrendingUp,
    },
    {
      title: "Progress Score",
      value: "85",
      change: "+5",
      icon: ChartLine,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card 
          key={stat.title}
          className="stat-card animate-enter"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
              <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
              <p className="text-sm font-medium text-emerald-600 mt-1">
                {stat.change}
              </p>
            </div>
            <stat.icon className="h-5 w-5 text-muted-foreground" />
          </div>
        </Card>
      ))}
    </div>
  );
};
