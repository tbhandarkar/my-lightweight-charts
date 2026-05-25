import { CheckCircle2, GitBranch, ShieldCheck, Workflow } from 'lucide-react';

const items = [
	{
		icon: Workflow,
		title: 'Adapter boundary',
		description: 'React owns lifecycle. The chart adapter owns imperative Lightweight Charts mutations.',
	},
	{
		icon: GitBranch,
		title: 'Plugin runtime',
		description: 'Plugins declare identity, lifecycle, and chart context without hidden tool-specific contracts.',
	},
	{
		icon: ShieldCheck,
		title: 'Deterministic data',
		description: 'Sample market data is generated from fixed formulas for reproducible builds and tests.',
	},
];

export function SystemPanel(): JSX.Element {
	return (
		<aside className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
			<div className="mb-6 flex items-center gap-3">
				<div className="rounded-2xl bg-violet-400/10 p-3 text-violet-200">
					<CheckCircle2 size={22} />
				</div>
				<div>
					<h2 className="text-lg font-semibold text-white">Implementation map</h2>
					<p className="text-sm text-slate-400">Production extension seams</p>
				</div>
			</div>
			<div className="space-y-4">
				{items.map(item => (
					<div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
						<div className="mb-3 flex items-center gap-3 text-violet-100">
							<item.icon size={18} />
							<h3 className="font-semibold">{item.title}</h3>
						</div>
						<p className="text-sm leading-6 text-slate-400">{item.description}</p>
					</div>
				))}
			</div>
		</aside>
	);
}
