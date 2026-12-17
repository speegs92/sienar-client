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

/**
 * Indicates that the service referenced in the constructor is not registered in the DI container
 */
export class ServiceNotRegisteredError extends Error {
	/**
	 * Creates a new instance of <code>ServiceNotRegisteredError</code>
	 *
	 * @param ctor The constructor of the service which is not registered
	 * @param key The key of the service which is not registered
	 * @param options The error options, if any
	 */
	constructor(
		ctor: Constructor<any>,
		key: string|undefined,
		options?: ErrorOptions
	) {
		let message = `No service with constructor ${ctor.name} is registered in the container`;
		if (key) {
			message += `. Provided key: ${key}`;
		} else {
			message += '. No key provided';
		}

		super(message, options);
	}
}
