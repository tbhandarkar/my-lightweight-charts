import { ChartPlugin, ChartPluginContext, ChartPluginRuntime } from '../types/chart-system';

export class PluginHost {
	private readonly _runtimes = new Map<string, ChartPluginRuntime>();

	public install(plugin: ChartPlugin, context: ChartPluginContext): void {
		if (this._runtimes.has(plugin.id)) {
			return;
		}

		const cleanup = plugin.install(context);
		this._runtimes.set(plugin.id, {
			plugin,
			dispose: typeof cleanup === 'function' ? cleanup : () => undefined,
		});
	}

	public uninstall(pluginId: string): void {
		const runtime = this._runtimes.get(pluginId);
		if (runtime === undefined) {
			return;
		}

		runtime.dispose();
		this._runtimes.delete(pluginId);
	}

	public dispose(): void {
		for (const runtime of this._runtimes.values()) {
			runtime.dispose();
		}
		this._runtimes.clear();
	}

	public plugins(): readonly ChartPlugin[] {
		return Array.from(this._runtimes.values(), runtime => runtime.plugin);
	}
}
