"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (<div className="card"><p className="mb-3">Something went wrong loading this page.</p><button className="btn" onClick={reset}>Try again</button></div>);
}
