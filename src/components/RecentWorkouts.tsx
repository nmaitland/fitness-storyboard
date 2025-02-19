
import { Card } from "@/components/ui/card";

const workouts = [
  {
    id: 1,
    date: "Today",
    type: "Upper Body",
    duration: "45 min",
    intensity: "High",
  },
  {
    id: 2,
    date: "Yesterday",
    type: "Lower Body",
    duration: "50 min",
    intensity: "Medium",
  },
  {
    id: 3,
    date: "2 days ago",
    type: "Cardio",
    duration: "30 min",
    intensity: "High",
  },
];

export const RecentWorkouts = () => {
  return (
    <Card className="stat-card mt-6">
      <h3 className="text-lg font-semibold mb-4">Recent Workouts</h3>
      <div className="space-y-4">
        {workouts.map((workout, index) => (
          <div
            key={workout.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 animate-enter"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div>
              <p className="font-medium">{workout.type}</p>
              <p className="text-sm text-muted-foreground">{workout.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{workout.duration}</p>
              <p className="text-sm text-muted-foreground">{workout.intensity}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
