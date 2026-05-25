import { createTextWatermark } from 'lightweight-charts';

import { ChartPlugin } from '../types/chart-system';

export const sessionWatermarkPlugin: ChartPlugin = {
	id: 'session-watermark',
	name: 'Session Watermark',
	description: 'Adds non-intrusive instrument context to the chart canvas.',
	install: context => {
		const targetPane = context.chart.panes()[0];
		if (targetPane === undefined) {
			return undefined;
		}

		const watermark = createTextWatermark(targetPane, {
			horzAlign: 'center',
			vertAlign: 'center',
			lines: [
				{
					text: 'CLAUDE / CURSOR READY',
					color: context.theme.id === 'aurora-dark' ? 'rgba(226, 232, 240, 0.10)' : 'rgba(15, 23, 42, 0.08)',
					fontSize: 34,
					fontStyle: 'bold',
				},
				{
					text: 'Typed plugin host + Canvas renderer boundary',
					color: context.theme.id === 'aurora-dark' ? 'rgba(148, 163, 184, 0.16)' : 'rgba(71, 85, 105, 0.16)',
					fontSize: 13,
				},
			],
		});

		context.requestUpdate();

		return () => {
			watermark.detach();
		};
	},
};
