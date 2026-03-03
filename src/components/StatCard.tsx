import { theme } from "./Submissions";
import { Card, CardContent } from "./ui/card";

function StatCard({
  label,
  value,
  icon,
  colors,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  colors: { value: string; bg: string; border: string };
}) {
  return (
    <Card className={`${theme.cardBg} ${colors.border} shadow-none border`}>
      <CardContent className="px-6 pt-6 pb-5">
        <div className="flex items-center justify-between mb-4">
          <div
            className={`font-semibold uppercase tracking-widest ${theme.textMuted} text-lg `}
          >
            {label}
          </div>
          <div
            className={`w-9 h-9 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center`}
          >
            <span className={`${colors.value} [&>svg]:w-5 [&>svg]:h-5`}>
              {icon}
            </span>
          </div>
        </div>
        <div
          className={`text-4xl font-bold tracking-tight ${colors.value} text-lg`}
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}

export default StatCard;
