import { type ConcreteConstructor } from '@sienar/core';
import { type Container, ServiceContainer } from '@sienar/di';
import { type Plugin, PluginTrackingMetadata } from './plugins.ts';

/**
 * An adapter which must be extended in order to run custom Sienar applications
 */
export abstract class ApplicationAdapter {
	/**
	 * Runs the application
	 */
	public abstract run(): Promise<void>;
}

/**
 * The configurable options for the Sienar application
 */
export interface ApplicationOptions {
	/**
	 * The constructor to use for the container
	 */
	container?: ConcreteConstructor<Container>;
}

/**
 * The Sienar application
 */
export class Application {
	#plugins: Set<ConcreteConstructor<Plugin>> = new Set();
	readonly #container: Container;

	get container() {
		return this.#container;
	}

	private constructor(
		options?: ApplicationOptions
	) {
		options = Object.assign({
			container: ServiceContainer,
		}, options ?? {});

		this.#container = new options.container!();
	}

	/**
	 * Adds a plugin of the given type to the application
	 *
	 * @param type The plugin constructor
	 * @returns the application
	 */
	public addPlugin(type: ConcreteConstructor<Plugin>): Application {
		if (this.#plugins.has(type)) {
			return this;
		}

		const pluginMetadata = type[Symbol.metadata];
		if (pluginMetadata instanceof PluginTrackingMetadata) {
			// JS decorators are executed in reverse order
			[...pluginMetadata.dependentPlugins!]
				.reverse()
				.map(p => this.addPlugin(p));
		}

		this.#plugins.add(type);

		const plugin = new type();
		plugin.execute(this);

		return this;
	}

	/**
	 * Creates a new Sienar application
	 *
	 * @param options The application configuration options
	 * @returns the new Sienar application
	 */
	public static create(
		options?: ApplicationOptions
	): Application {
		return new Application(options);
	}

	/**
	 * Runs the application
	 */
	public async run(): Promise<void> {
		const scope = this.#container.createScope();
		const adapter = scope.getRequired(ApplicationAdapter);
		await adapter.run();
	}
}
