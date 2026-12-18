import type { Constructor } from '@sienar/core';
import type { Scope } from './scopes.ts';

/**
 * The available service lifetimes
 */
export type Lifetime =
	| 'singleton'
	| 'scoped'
	| 'transient';

/**
 * The data needed to instantiate a service
 */
export type ServiceDescriptor<T> =
	& {
		/**
		 * The lifetime of the service
		 */
		lifetime: Lifetime;
	}
	& ({
		/**
		 * Discriminator marking the service factory as a constructor
		 */
		type: 'constructor';

		/**
		 * The service implementation constructor
		 */
		factory: Constructor<T>;
	}
	| {
		/**
		 * Discriminator marking the service factory as a factory function
		 */
		type: 'factory';

		/**
		 * The service factory function
		 */
		factory: ServiceFactory<T>;
	});

/**
 * A factory function which instantiates a new service
 */
export interface ServiceFactory<T> {
	(scope: Scope): T;
}

/**
 * A decorator metadata object which tracks injected services
 */
export type ServiceTrackingMetadata = DecoratorMetadataObject & { services: {[id: string]:InjectedService} |undefined };

/**
 * A description of a service
 */
export interface InjectedService {
	/**
	 * The key of the injected service
	 */
	key: string;

	/**
	 * The type of the injected service
	 */
	type: Constructor<any>;
}

/**
 * A concrete type against which runtime checks can verify the implementation of the <code>ServiceTrackingMetadata</code> type
 */
export const ServiceTrackingMetadata = {
	[Symbol.hasInstance](x: any): x is ServiceTrackingMetadata {
		return typeof x?.services === 'object';
	}
}
