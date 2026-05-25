import { CandlestickData, DeepPartial, IChartApi, ISeriesApi, Time } from 'lightweight-charts';

export type MarketRegime = 'risk-on' | 'risk-off' | 'neutral';

export type SeriesKind = 'candlestick' | 'volume';

export interface MarketBar extends CandlestickData<Time> {
	readonly volume: number;
}

export interface MarketSnapshot {
	readonly symbol: string;
	readonly name: string;
	readonly venue: string;
	readonly currency: string;
	readonly bars: readonly MarketBar[];
	readonly regime: MarketRegime;
}

export interface ChartTheme {
	readonly id: 'aurora-dark' | 'paper-light';
	readonly background: string;
	readonly surface: string;
	readonly text: string;
	readonly mutedText: string;
	readonly grid: string;
	readonly accent: string;
	readonly positive: string;
	readonly negative: string;
}

export interface ChartPluginContext {
	readonly chart: IChartApi;
	readonly series: ReadonlyMap<SeriesKind, ISeriesApi<'Candlestick' | 'Histogram'>>;
	readonly requestUpdate: () => void;
	readonly theme: ChartTheme;
}

export interface ChartPlugin {
	readonly id: string;
	readonly name: string;
	readonly description: string;
	readonly install: (context: ChartPluginContext) => void | (() => void);
}

export interface ChartPluginRuntime {
	readonly plugin: ChartPlugin;
	readonly dispose: () => void;
}

export interface ChartSystemOptions {
	readonly theme: ChartTheme;
	readonly symbol: string;
	readonly showVolume: boolean;
	readonly showWatermark: boolean;
	readonly chartOptions?: DeepPartial<Parameters<IChartApi['applyOptions']>[0]>;
}

export interface DerivedMetric {
	readonly label: string;
	readonly value: string;
	readonly delta: string;
	readonly tone: 'positive' | 'negative' | 'neutral';
}
