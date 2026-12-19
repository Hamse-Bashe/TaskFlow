export default function Loading() {
  return (<div className="space-y-3 animate-pulse">{[0,1,2].map((i) => <div key={i} className="h-20 rounded-2xl" style={{ background: "var(--surface)" }} />)}</div>);
}
