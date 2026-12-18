import type { ConcreteConstructor } from '@sienar/core';
import type { Application } from './applications.ts';

/**
 * A base class for plugins
 */
export abstract class Plugin {
	/**
	 * Executes the plugin code
	 */
	abstract execute(app: Application): void;
}

/**
 * Indicates that a plugin depends upon another plugin
 *
 * @param type The plugin type
 * @constructor
 */
export function DependsOn(type: ConcreteConstructor<Plugin>) {
	return (_: any, context: DecoratorContext) => {
		const metadata = context.metadata! as PluginTrackingMetadata;
		metadata.dependentPlugins ??= [];
		metadata.dependentPlugins.push(type);
	}
}

/**
 * A decorator metadata object which tracks injected services
 */
export type PluginTrackingMetadata = DecoratorMetadataObject & { dependentPlugins: ConcreteConstructor<Plugin>[] | undefined };

/**
 * A concrete type against which runtime checks can verify the implementation of the <code>PluginTrackingMetadata</code> interface
 */
export const PluginTrackingMetadata = {
	[Symbol.hasInstance](x: any): x is PluginTrackingMetadata {
		return Array.isArray(x?.dependentPlugins);
	}
}
