"use client";

interface StatsCardProps {
  title: string;
  value: string;
  gradient?: string;
}

export default function StatsCard({ title, value, gradient }: StatsCardProps) {
  return (
    <div className="stat-card" style={{background: gradient ?? 'linear-gradient(135deg, #559701, #76b626)'}}>
      <div>
        <div className="label">{title}</div>
        <div className="value">{value}</div>
      </div>
    </div>
  );
}
