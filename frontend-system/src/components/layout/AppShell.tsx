import { ReactNode } from 'react';

interface AppShellProps {
	readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps): JSX.Element {
	return (
		<main className="min-h-screen overflow-hidden bg-[#050816] text-white">
			<div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.28),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.18),transparent_30%),linear-gradient(135deg,rgba(15,23,42,0.72),rgba(2,6,23,1))]" />
			<div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
				{children}
			</div>
		</main>
	);
}
