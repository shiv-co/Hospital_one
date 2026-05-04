import { Inbox } from "lucide-react";

function EmptyState({ title, copy }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-blue-50/40 p-6 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-600">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-4 font-semibold text-gray-900">{title}</p>
      <p className="mt-2 text-sm text-gray-500">{copy}</p>
    </div>
  );
}

export default EmptyState;
