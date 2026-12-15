import type { Constructor } from '@sienar/core';
import type { ServiceTrackingMetadata } from './types.ts';

/**
 * Marks a class property as an injected service
 *
 * @param type The service type
 * @param key The service key, if any
 * @constructor
 */
export function Inject(type: Constructor<any>, key: string = '') {
	return (_: any, context: DecoratorContext) => {
		const metadata = context.metadata! as ServiceTrackingMetadata;
		metadata.services ??= {};
		metadata.services[String(context.name)] = { key, type };
	}
}
