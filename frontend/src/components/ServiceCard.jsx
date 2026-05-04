import { Activity, HeartPulse, ShieldPlus, Stethoscope } from "lucide-react";

const iconVariants = [
  { bg: "bg-blue-50", text: "text-primary", symbol: Stethoscope },
  { bg: "bg-sky-50", text: "text-sky-600", symbol: HeartPulse },
  { bg: "bg-cyan-50", text: "text-cyan-600", symbol: ShieldPlus },
  { bg: "bg-indigo-50", text: "text-indigo-600", symbol: Activity },
];

function ServiceCard({ service, index = 0 }) {
  const icon = iconVariants[index % iconVariants.length];
  const Icon = icon.symbol;

  return (
    <article className="card-shell group flex h-full flex-col">
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ease-in-out group-hover:scale-105 ${icon.bg} ${icon.text}`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-ink">{service.name}</h3>
      <p className="mt-3 text-sm text-gray-600 leading-relaxed">{service.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
        <span className="font-medium text-primary">Rs. {service.price}</span>
        <span className="text-slategray">{service.duration} min</span>
      </div>
    </article>
  );
}

export default ServiceCard;
