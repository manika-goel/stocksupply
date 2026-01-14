interface StatsCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
}

export default function StatsCard({ title, value, icon }: StatsCardProps) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm flex items-center gap-4 border">
      <div className="text-3xl">{icon}</div>
      <div>
        <h3 className="text-gray-600 text-sm">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
