import { STATUSES } from "../lib/shop";

const STATUS_CLASS = {
  "to-pack": "bg-tape text-[#14241f]",
  "on-hold": "bg-hold",
  shipped: "bg-shipped",
  delivered: "bg-delivered",
  cancelled: "bg-sunken text-muted",
};

const StatusSelect = ({ order, onChange }) => (
  <select
    aria-label={`Status of order ${order.id}`}
    value={order.status}
    onChange={(e) => onChange(e.target.value)}
    className={`h-9 rounded px-2 text-sm font-semibold ${STATUS_CLASS[order.status]}`}
  >
    {STATUSES.map((status) => (
      <option key={status.id} value={status.id} className="bg-surface text-ink">
        {status.label}
      </option>
    ))}
  </select>
);

export default StatusSelect;
