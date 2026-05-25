import {
	CandlestickSeries,
	ColorType,
	createChart,
	CrosshairMode,
	HistogramSeries,
	IChartApi,
	ISeriesApi,
} from 'lightweight-charts';

import { ChartPlugin, ChartSystemOptions, MarketSnapshot, SeriesKind } from '../types/chart-system';

import { PluginHost } from './plugin-host';

export interface ChartSystemRuntime {
	readonly chart: IChartApi;
	readonly series: ReadonlyMap<SeriesKind, ISeriesApi<'Candlestick' | 'Histogram'>>;
	readonly plugins: PluginHost;
	readonly update: (snapshot: MarketSnapshot, options: ChartSystemOptions, plugins: readonly ChartPlugin[]) => void;
	readonly dispose: () => void;
}

function applyTheme(chart: IChartApi, options: ChartSystemOptions): void {
	const { theme } = options;
	chart.applyOptions({
		layout: {
			background: { type: ColorType.Solid, color: theme.background },
			textColor: theme.text,
			fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		},
		grid: {
			vertLines: { color: theme.grid },
			horzLines: { color: theme.grid },
		},
		crosshair: {
			mode: CrosshairMode.Normal,
			vertLine: { color: theme.accent, labelBackgroundColor: theme.accent },
			horzLine: { color: theme.accent, labelBackgroundColor: theme.accent },
		},
		rightPriceScale: {
			borderColor: theme.grid,
		},
		timeScale: {
			borderColor: theme.grid,
			timeVisible: true,
			secondsVisible: false,
		},
		...options.chartOptions,
	});
}

function setData(series: ReadonlyMap<SeriesKind, ISeriesApi<'Candlestick' | 'Histogram'>>, snapshot: MarketSnapshot, showVolume: boolean): void {
	const priceSeries = series.get('candlestick') as ISeriesApi<'Candlestick'> | undefined;
	const volumeSeries = series.get('volume') as ISeriesApi<'Histogram'> | undefined;

	priceSeries?.setData(snapshot.bars.map(bar => ({
		time: bar.time,
		open: bar.open,
		high: bar.high,
		low: bar.low,
		close: bar.close,
	})));

	volumeSeries?.setData(showVolume ? snapshot.bars.map(bar => ({
		time: bar.time,
		value: bar.volume,
		color: bar.close >= bar.open ? 'rgba(34, 197, 94, 0.34)' : 'rgba(244, 63, 94, 0.34)',
	})) : []);
}

function syncPlugins(host: PluginHost, chart: IChartApi, series: ReadonlyMap<SeriesKind, ISeriesApi<'Candlestick' | 'Histogram'>>, options: ChartSystemOptions, plugins: readonly ChartPlugin[]): void {
	host.dispose();
	for (const plugin of plugins) {
		host.install(plugin, {
			chart,
			series,
			theme: options.theme,
			requestUpdate: () => chart.applyOptions({}),
		});
	}
}

export function createChartSystem(container: HTMLElement, snapshot: MarketSnapshot, options: ChartSystemOptions, plugins: readonly ChartPlugin[]): ChartSystemRuntime {
	const chart = createChart(container, {
		autoSize: true,
		height: 520,
		localization: {
			priceFormatter: (price: number) => `$${price.toFixed(2)}`,
		},
	});
	const priceSeries = chart.addSeries(CandlestickSeries, {
		upColor: options.theme.positive,
		downColor: options.theme.negative,
		borderVisible: false,
		wickUpColor: options.theme.positive,
		wickDownColor: options.theme.negative,
		priceLineColor: options.theme.accent,
	});
	const volumeSeries = chart.addSeries(HistogramSeries, {
		priceFormat: { type: 'volume' },
		priceScaleId: '',
		lastValueVisible: false,
		priceLineVisible: false,
	});

	volumeSeries.priceScale().applyOptions({
		scaleMargins: {
			top: 0.78,
			bottom: 0,
		},
	});

	const series = new Map<SeriesKind, ISeriesApi<'Candlestick' | 'Histogram'>>([
		['candlestick', priceSeries],
		['volume', volumeSeries],
	]);
	const pluginHost = new PluginHost();

	applyTheme(chart, options);
	setData(series, snapshot, options.showVolume);
	syncPlugins(pluginHost, chart, series, options, plugins);
	chart.timeScale().fitContent();

	return {
		chart,
		series,
		plugins: pluginHost,
		update: (nextSnapshot, nextOptions, nextPlugins) => {
			applyTheme(chart, nextOptions);
			priceSeries.applyOptions({
				upColor: nextOptions.theme.positive,
				downColor: nextOptions.theme.negative,
				wickUpColor: nextOptions.theme.positive,
				wickDownColor: nextOptions.theme.negative,
				priceLineColor: nextOptions.theme.accent,
			});
			setData(series, nextSnapshot, nextOptions.showVolume);
			syncPlugins(pluginHost, chart, series, nextOptions, nextPlugins);
		},
		dispose: () => {
			pluginHost.dispose();
			chart.remove();
		},
	};
}
