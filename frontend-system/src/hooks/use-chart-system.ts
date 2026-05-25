import { RefObject, useEffect, useRef } from 'react';

import { createChartSystem, ChartSystemRuntime } from '../system/chart-adapter';
import { ChartPlugin, ChartSystemOptions, MarketSnapshot } from '../types/chart-system';

export function useChartSystem(containerRef: RefObject<HTMLDivElement | null>, snapshot: MarketSnapshot, options: ChartSystemOptions, plugins: readonly ChartPlugin[]): RefObject<ChartSystemRuntime | null> {
	const runtimeRef = useRef<ChartSystemRuntime | null>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (container === null) {
			return undefined;
		}

		runtimeRef.current = createChartSystem(container, snapshot, options, plugins);

		return () => {
			runtimeRef.current?.dispose();
			runtimeRef.current = null;
		};
	}, [containerRef]);

	useEffect(() => {
		runtimeRef.current?.update(snapshot, options, plugins);
	}, [snapshot, options, plugins]);

	return runtimeRef;
}
