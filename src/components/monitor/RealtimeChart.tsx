import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { RealtimeSeries } from '../../types/ethercat';

const COLORS = ['#1677ff', '#52c41a', '#faad14', '#ff4d4f', '#722ed1', '#13c2c2', '#eb2f96', '#fa8c16'];

interface Props {
  series: RealtimeSeries[];
}

export default function RealtimeChart({ series }: Props) {
  if (series.length === 0) {
    return <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>请选择从站开始监控</div>;
  }

  const merged = new Map<number, Record<string, number>>();
  for (const s of series) {
    for (const p of s.data) {
      const existing = merged.get(p.timestamp) || {};
      existing[s.entryName] = p.value;
      merged.set(p.timestamp, existing);
    }
  }

  const data = Array.from(merged.entries())
    .map(([ts, values]) => ({ time: ts, ...values }))
    .sort((a, b) => a.time - b.time);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
        <XAxis
          dataKey="time"
          tickFormatter={(v: number) => new Date(v).toLocaleTimeString()}
          stroke="#666"
          tick={{ fontSize: 11 }}
        />
        <YAxis stroke="#666" tick={{ fontSize: 11 }} />
        <Tooltip
          labelFormatter={(v) => new Date(Number(v)).toLocaleTimeString()}
          contentStyle={{ background: '#1f1f1f', border: '1px solid #333' }}
        />
        <Legend />
        {series.map((s, i) => (
          <Line
            key={`${s.slaveId}-${s.pdoIndex}-${s.subIndex}`}
            type="monotone"
            dataKey={s.entryName}
            stroke={COLORS[i % COLORS.length]}
            dot={false}
            isAnimationActive={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
