import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDate, formatMoney } from "../lib/shop";

const formatRange = ({ start, end }) =>
  start.getTime() === end.getTime()
    ? formatDate(start)
    : `${formatDate(start)} to ${formatDate(end)}`;

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded border border-line bg-surface px-3 py-2 text-sm shadow-lg">
      <p className="text-muted">{formatRange(point)}</p>
      <p className="font-semibold">{formatMoney(point.current)}</p>
      <p className="text-muted">{formatMoney(point.previous)} period before</p>
    </div>
  );
};

const SalesChart = ({ points, days, step }) => {
  const last = points.length - 1;
  return (
    <>
      <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-brand" /> Last {days} days
        </li>
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-previous" /> The {days} days before
        </li>
        {step > 1 && <li>Each point is {step} days</li>}
      </ul>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={points}
            margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
          >
            <CartesianGrid vertical={false} stroke="var(--color-line)" />
            <XAxis
              dataKey="start"
              tickFormatter={formatDate}
              tick={{ fill: "var(--color-muted)", fontSize: 13 }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-line)" }}
              minTickGap={40}
              tickMargin={8}
            />
            <YAxis
              tickFormatter={(v) => `$${v.toLocaleString("en-US")}`}
              tick={{ fill: "var(--color-muted)", fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              tickCount={4}
              width={56}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "var(--color-muted)" }}
              isAnimationActive={false}
            />
            <Line
              dataKey="previous"
              stroke="var(--color-previous)"
              strokeWidth={2}
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
            <Area
              dataKey="current"
              stroke="var(--color-brand)"
              strokeWidth={2}
              fill="var(--color-brand)"
              fillOpacity={0.1}
              isAnimationActive={false}
              activeDot={{ r: 5, stroke: "var(--color-surface)", strokeWidth: 2 }}
              dot={({ cx, cy, index, key }) =>
                index === last ? (
                  <circle
                    key={key}
                    cx={cx}
                    cy={cy}
                    r={5}
                    fill="var(--color-brand)"
                    stroke="var(--color-surface)"
                    strokeWidth={2}
                  />
                ) : (
                  <g key={key} />
                )
              }
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-3 text-sm">
        <summary className="w-fit cursor-pointer text-muted hover:text-ink">
          Show as a table
        </summary>
        <div className="mt-2 max-h-64 overflow-auto border border-line">
          <table className="w-full text-left tabular-nums">
            <thead className="sticky top-0 bg-sunken">
              <tr>
                <th className="px-3 py-2 font-semibold">Date</th>
                <th className="px-3 py-2 text-right font-semibold">Sales</th>
                <th className="px-3 py-2 text-right font-semibold">
                  Period before
                </th>
              </tr>
            </thead>
            <tbody>
              {points.map((point) => (
                <tr key={point.start} className="border-t border-line">
                  <td className="px-3 py-1.5">{formatRange(point)}</td>
                  <td className="px-3 py-1.5 text-right">
                    {formatMoney(point.current)}
                  </td>
                  <td className="px-3 py-1.5 text-right text-muted">
                    {formatMoney(point.previous)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
};

export default SalesChart;
