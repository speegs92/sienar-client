import { AsyncDisposable, type ConcreteConstructor, type Constructor, Disposable } from '@sienar/core';
import { ServiceTrackingMetadata, type ServiceDescriptor } from './types.ts';
import { ServiceNotRegisteredError } from './utils.ts';
import type { Container } from './containers.ts';

const singletons: Map<ServiceDescriptor<any>['factory'], Record<string, any>> = new Map();

/**
 * A scope for tracking and disposing dependency instances
 */
export abstract class Scope implements AsyncDisposable {
	/**
	 * Instantiates the service identified by the provided constructor if one exists
	 *
	 * @param ctor The service constructor
	 * @param key The service key, if any
	 * @returns the requested service instance, or <code>undefined</code> if one could not be created
	 */
	abstract get<T>(
		ctor: Constructor<T>,
		key?: string
	): T|undefined;

	/**
	 * Instantiates the service identified by the provided constructor and throws if the service doesn't exist
	 *
	 * @param ctor The service constructor
	 * @param key The service key, if any
	 * @returns the requested service instance
	 *
	 * @throws ServiceNotRegisteredError if the requested service is not registered
	 */
	abstract getRequired<T>(
		ctor: Constructor<T>,
		key?: string
	): T;

	/**
	 * Instantiates all registered versions of the service identified by the provided constructor
	 *
	 * @param ctor The service constructor
	 * @param key The service key, if any
	 * @returns the requested service instances
	 */
	abstract getAll<T>(
		ctor: Constructor<T>,
		key?: string
	): T[]

	/**
	 * @inheritDoc
	 */
	abstract [Symbol.asyncDispose](): Promise<void>;
}

/**
 * The default service scope implementation
 */
export class ServiceScope extends Scope {
	#container: Container;
	#scoped: Map<ServiceDescriptor<any>['factory'], Record<string, any>> = new Map();
	#orderedServices: any[] = [];

	/**
	 * Creates a new instance of <code>ServiceScope</code>
	 *
	 * @param container The DI container
	 */
	constructor(container: Container) {
		super();
		this.#container = container;
	}

	/**
	 * @inheritDoc
	 */
	get<T>(
		ctor: Constructor<T>,
		key?: string
	): T|undefined {
		const descriptor = this.#container.getServiceDescriptor(ctor, key ?? '');
		if (!descriptor) {
			return undefined;
		}

		return this.#getService(descriptor, key ?? '');
	}

	/**
	 * @inheritDoc
	 */
	getRequired<T>(
		ctor: Constructor<T>,
		key?: string
	): T {
		const descriptor = this.#container.getServiceDescriptor(ctor, key ?? '');
		if (!descriptor) {
			throw new ServiceNotRegisteredError(ctor, key);
		}

		return this.#getService(descriptor, key ?? '');
	}

	/**
	 * @inheritDoc
	 */
	getAll<T>(
		ctor: Constructor<T>,
		key?: string
	): T[] {
		const descriptors = this.#container.getAllServiceDescriptors(ctor, key ?? '');
		return descriptors.map(d => this.#getService(d, key ?? ''));
	}

	#getService<T>(
		descriptor: ServiceDescriptor<T>,
		key: string
	): T {
		switch (descriptor.lifetime) {
			case 'singleton':
				if (!singletons.has(descriptor.factory)) {
					singletons.set(descriptor.factory, {});
				}

				const keyedSingletons = singletons.get(descriptor.factory)!;
				keyedSingletons[key] ??= this.#createService(descriptor);

				return keyedSingletons[key];
			case 'scoped':
				if (!this.#scoped.has(descriptor.factory)) {
					this.#scoped.set(descriptor.factory, {});
				}

				const keyedScoped = this.#scoped.get(descriptor.factory)!;
				if (!keyedScoped[key]) {
					keyedScoped[key] = this.#createService(descriptor);
					this.#orderedServices.push(keyedScoped[key]);
				}

				return keyedScoped[key];
			case 'transient':
				const service = this.#createService(descriptor);
				this.#orderedServices.push(service);
				return service;
		}
	}

	#createService<T>(descriptor: ServiceDescriptor<T>): T {
		if (descriptor.type === 'factory') {
			return descriptor.factory(this);
		}

		const meta = descriptor.factory[Symbol.metadata];
		if (!(meta instanceof ServiceTrackingMetadata)) {
			return new (descriptor.factory as ConcreteConstructor<T>)();
		}

		const instance = new (descriptor.factory as ConcreteConstructor<T>);

		for (let prop in meta.services) {
			const injectedData = meta.services[prop];
			(instance as { [id: string]: any })[prop] = this.getRequired(injectedData.type, injectedData.key);
		}

		return instance;
	}

	/**
	 * @inheritDoc
	 */
	async [Symbol.asyncDispose](): Promise<void> {
		const asyncDisposables: Promise<void>[] = [];

		for (let service of this.#orderedServices) {
			if (service instanceof AsyncDisposable) {
				asyncDisposables.push(service[Symbol.asyncDispose]());
			} else if (service instanceof Disposable) {
				service[Symbol.dispose]();
			}
		}

		await Promise.allSettled(asyncDisposables);
	}
}
