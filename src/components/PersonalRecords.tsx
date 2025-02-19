
import { Card } from "@/components/ui/card";

const records = [
  { exercise: "Bench Press", weight: "225 lbs", date: "Mar 15" },
  { exercise: "Squat", weight: "315 lbs", date: "Mar 12" },
  { exercise: "Deadlift", weight: "405 lbs", date: "Mar 10" },
];

export const PersonalRecords = () => {
  return (
    <Card className="stat-card mt-6">
      <h3 className="text-lg font-semibold mb-4">Personal Records</h3>
      <div className="space-y-4">
        {records.map((record, index) => (
          <div
            key={record.exercise}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 animate-enter"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div>
              <p className="font-medium">{record.exercise}</p>
              <p className="text-sm text-muted-foreground">Set on {record.date}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-primary-foreground">
                {record.weight}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
