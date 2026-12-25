import { type ConcreteConstructor } from '@sienar/core';
import { type Component } from './components.ts';

/**
 * Renders the page content
 */
export abstract class RenderManager {
	/**
	 * Opens an HTML element
	 *
	 * @param el The name of the element to open
	 */
	abstract openElement(el: string, key: string): void;

	/**
	 * Adds attributes to the active HTML element
	 *
	 * @param attrs The attributes to add
	 */
	abstract addAttributes(attrs: Record<string, any>, key: string): void;

	/**
	 * Closes the active HTML element
	 */
	abstract closeElement(key: string): void;

	/**
	 * Opens a component
	 *
	 * @param component The
	 */
	abstract openComponent(component: ConcreteConstructor<Component>, key: string): void;

	/**
	 * Adds parameters to the active component
	 *
	 * @param parameters Theparameters to add
	 */
	abstract addParameters(parameters: Record<string, any>, key: string): void;

	/**
	 * Closes the active component
	 */
	abstract closeComponent(key: string): void;

	/**
	 * Adds child content to the active element or component
	 *
	 * @param childContent
	 */
	abstract addChildContent<T>(childContent: RenderFragment<T>|RenderFragment<T>[], key: string): void;

	/**
	 * Returns the final output
	 */
	abstract build(): Node;
}

/**
 * A function which renders content
 */
export interface Renderer {
	(r: RenderManager): void;
}

/**
 * A function which returns a render function
 */
export interface RenderFragment<T = undefined> {
	(arg: T): Renderer;
}
