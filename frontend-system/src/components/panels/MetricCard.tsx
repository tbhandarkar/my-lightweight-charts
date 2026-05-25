import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';

import { DerivedMetric } from '../../types/chart-system';

const toneClassName = {
	positive: 'text-emerald-300 bg-emerald-400/10 border-emerald-300/20',
	negative: 'text-rose-300 bg-rose-400/10 border-rose-300/20',
	neutral: 'text-sky-300 bg-sky-400/10 border-sky-300/20',
};

export function MetricCard({ metric }: { readonly metric: DerivedMetric }): JSX.Element {
	const Icon = metric.tone === 'positive' ? ArrowUpRight : metric.tone === 'negative' ? ArrowDownRight : ArrowRight;
	return (
		<article className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl shadow-slate-950/20 backdrop-blur">
			<p className="text-sm text-slate-400">{metric.label}</p>
			<div className="mt-3 flex items-end justify-between gap-4">
				<p className="text-2xl font-semibold text-white">{metric.value}</p>
				<span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClassName[metric.tone]}`}>
					<Icon size={14} />
					{metric.delta}
				</span>
			</div>
		</article>
	);
}
