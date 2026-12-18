import { ServiceScope, type Scope } from './scopes.ts';
import type { ConcreteConstructor, Constructor } from '@sienar/core';
import type { Lifetime, ServiceDescriptor, ServiceFactory } from './types.ts';

/**
 * A dependency injection container
 */
export abstract class Container {
	/**
	 * Adds a service to the service container
	 *
	 * @param lifetime The lifetime of the service to add
	 * @param service The service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract add<T>(
		lifetime: Lifetime,
		service: Constructor<T>,
		key?: string
	): Container;

	/**
	 * Adds a service to the service container with a factory function
	 *
	 * @param lifetime The lifetime of the service to add
	 * @param service The service to add
	 * @param factory The factory function
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addFactory<T>(
		lifetime: Lifetime,
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key?: string
	): Container;

	/**
	 * Adds a service to the service container with a specific implementation
	 *
	 * @param lifetime The lifetime of the service to add
	 * @param serviceType The type of the service to add
	 * @param serviceImplementation The implementation of the service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addImplementation<TService, TImplementation extends TService>(
		lifetime: Lifetime,
		serviceType: Constructor<TService>,
		serviceImplementation: ConcreteConstructor<TImplementation>,
		key?: string
	): Container;

	/**
	 * Adds a singleton service to the service container
	 *
	 * @param service The service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addSingleton<T>(
		service: Constructor<T>,
		key?: string
	): Container;

	/**
	 * Adds a singleton service to the service container with a factory function
	 *
	 * @param service The service to add
	 * @param factory The factory function
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addSingletonFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key?: string
	): Container;

	/**
	 * Adds a singleton service to the service container with a specific implementation
	 *
	 * @param type The type of service to add
	 * @param implementation The implementation of the service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addSingletonImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key?: string
	): Container;

	/**
	 * Adds a scoped service to the service container
	 *
	 * @param service The service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addScoped<T>(
		service: Constructor<T>,
		key?: string
	): Container;

	/**
	 * Adds a scoped service to the service container with a factory function
	 *
	 * @param service The service to add
	 * @param factory The factory function
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addScopedFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key?: string
	): Container;

	/**
	 * Adds a scoped service to the service container with a specific implementation
	 *
	 * @param type The type of service to add
	 * @param implementation The implementation of the service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addScopedImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key?: string
	): Container;

	/**
	 * Adds a transient service to the service container
	 *
	 * @param service The service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addTransient<T>(
		service: Constructor<T>,
		key?: string
	): Container;

	/**
	 * Adds a transient service to the service container with a factory function
	 *
	 * @param service The service to add
	 * @param factory The factory function
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addTransientFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key?: string
	): Container;

	/**
	 * Adds a transient service to the service container with a specific implementation
	 *
	 * @param type The type of the service to add
	 * @param implementation The implementation of the service to add
	 * @param key The optional service key
	 *
	 * @returns The container
	 */
	abstract addTransientImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key?: string
	): Container;

	/**
	 * Gets the service descriptor for the given service, if defined
	 *
	 * @param type The type of the service for which to retrieve the descriptor
	 * @param key The service key
	 * @returns the service descriptor if it exists, else <code>undefined</code>
	 */
	abstract getServiceDescriptor<T>(
		type: Constructor<T>,
		key: string
	): ServiceDescriptor<T>|undefined;

	/**
	 * Gets all service descriptors for the given service
	 *
	 * @param type The type of the service for which to retrieve the descriptors
	 * @param key The service key
	 * @returns all registered service descriptors if any exist, else an empty array
	 */
	abstract getAllServiceDescriptors<T>(
		type: Constructor<T>,
		key: string
	): ServiceDescriptor<T>[]

	/**
	 * Creates a new DI scope for creating service instances
	 */
	abstract createScope(): Scope;
}

export class ServiceContainer extends Container {
	#services: Map<Constructor<any>, Record<string, ServiceDescriptor<any>[]>> = new Map();

	#add(
		type: Constructor<any>,
		key: string,
		descriptor: ServiceDescriptor<any>
	) {
		if (!this.#services.has(type)) {
			this.#services.set(type, {});
		}

		const record = this.#services.get(type)!;
		record[key] ??= [];

		record[key].push(descriptor);
	}

	/**
	 * @inheritDoc
	 */
	add<T>(
		lifetime: Lifetime,
		service: Constructor<T>,
		key: string = ''
	): Container {
		this.#add(
			service,
			key,
			{
				lifetime,
				type: 'constructor',
				factory: service
			}
		);

		return this;
	}

	/**
	 * @inheritDoc
	 */
	addFactory<T>(
		lifetime: Lifetime,
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key: string = ''
	): Container {
		this.#add(
			service,
			key,
			{
				lifetime,
				type: 'factory',
				factory
			}
		);

		return this;
	}

	/**
	 * @inheritDoc
	 */
	addImplementation<TService, TImplementation extends TService>(
		lifetime: Lifetime,
		serviceType: Constructor<TService>,
		serviceImplementation: ConcreteConstructor<TImplementation>,
		key: string = ''
	): Container {
		this.#add(
			serviceType,
			key,
			{
				lifetime,
				type: 'constructor',
				factory: serviceImplementation
			}
		);

		return this;
	}

	/**
	 * @inheritDoc
	 */
	addScoped<T>(
		service: Constructor<T>,
		key: string = ''
	): Container {
		return this.add('scoped', service, key);
	}

	/**
	 * @inheritDoc
	 */
	addScopedFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key: string = ''
	): Container {
		return this.addFactory('scoped', service, factory, key);
	}

	/**
	 * @inheritDoc
	 */
	addScopedImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key: string = ''
	): Container {
		return this.addImplementation('scoped', type, implementation, key);
	}

	/**
	 * @inheritDoc
	 */
	addSingleton<T>(
		service: Constructor<T>,
		key: string = ''
	): Container {
		return this.add('singleton', service, key);
	}

	/**
	 * @inheritDoc
	 */
	addSingletonFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key: string = ''
	): Container {
		return this.addFactory('singleton', service, factory, key);
	}

	/**
	 * @inheritDoc
	 */
	addSingletonImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key: string = ''
	): Container {
		return this.addImplementation('singleton', type, implementation, key);
	}

	/**
	 * @inheritDoc
	 */
	addTransient<T>(
		service: Constructor<T>,
		key: string = ''
	): Container {
		return this.add('transient', service, key);
	}

	/**
	 * @inheritDoc
	 */
	addTransientFactory<T>(
		service: Constructor<T>,
		factory: ServiceFactory<T>,
		key: string = ''
	): Container {
		return this.addFactory('transient', service, factory, key);
	}

	/**
	 * @inheritDoc
	 */
	addTransientImplementation<TService, TImplementation extends TService>(
		type: Constructor<TService>,
		implementation: ConcreteConstructor<TImplementation>,
		key: string = ''
	): Container {
		return this.addImplementation('transient', type, implementation, key);
	}

	/**
	 * @inheritDoc
	 */
	getServiceDescriptor<T>(
		type: Constructor<T>,
		key: string
	): ServiceDescriptor<T> | undefined {
		if (!this.#services.has(type)) {
			return undefined;
		}

		const descriptors = this.#services.get(type)![key];
		if (!descriptors || descriptors.length === 0) {
			return undefined;
		}

		return descriptors[descriptors.length - 1];
	}

	/**
	 * @inheritDoc
	 */
	getAllServiceDescriptors<T>(
		type: Constructor<T>,
		key: string
	): ServiceDescriptor<T>[] {
		if (!this.#services.has(type)) {
			return [];
		}

		const descriptors = this.#services.get(type)![key];
		return descriptors ?? [];
	}

	/**
	 * @inheritDoc
	 */
	createScope(): Scope {
		return new ServiceScope(this);
	}
}
