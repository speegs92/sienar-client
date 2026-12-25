import { Component, type RenderFragment, RenderManager } from '@sienar/rendering';
import type { ConcreteConstructor } from '@sienar/core';

export class BrowserRenderManager extends RenderManager {
	#nodes: Map<string, Node|Component<any>> = new Map();
	#output: Node = 2;
	#renderLevel: number = -1;

	/**
	 * @inheritDoc
	 */
	openElement(el: string, key: string): void {
		if (this.#nodes.has(key)) {
			return;
		}

		this.#renderLevel++;

		let node: Node;
		if (el === '') {
			node = document.createDocumentFragment();
		} else {
			node = document.createElement(el);
		}

		this.#nodes.set(key, node);

		if (!this.#output) {
			this.#output = node;
		}
	}

	/**
	 * @inheritDoc
	 */
	addAttributes(attrs: Record<string, any>, key: string): void {
		if (!this.#nodes.has(key)) {
			throw new ElementNotCreatedError(key);
		}

		const node = this.#nodes.get(key);
		if (node instanceof DocumentFragment) {
			throw new Error('Document fragments cannot have attributes');
		} else if (!(node instanceof HTMLElement)) {
			throw new Error('Components do not receive attributes. Please use the RenderManager.addProperties method instead.');
		}

		Object
			.keys(attrs)
			.forEach(k => (node as HTMLElement).setAttribute(k, attrs[k]));
	}

	/**
	 * @inheritDoc
	 */
	closeElement(key: string): void {

	}

	/**
	 * @inheritDoc
	 */
	openComponent(component: ConcreteConstructor<Component>, key: string): void {

	}

	/**
	 * @inheritDoc
	 */
	addParameters(parameters: Record<string, any>, key: string): void {

	}

	/**
	 * @inheritDoc
	 */
	closeComponent(key: string): void {

	}

	/**
	 * @inheritDoc
	 */
	addChildContent<T>(childContent: RenderFragment<T> | RenderFragment<T>[], key: string): void {

	}

	/**
	 * @inheritDoc
	 */
	build(): Node {
		return document.createElement('div');
	}
}

export class ElementNotCreatedError extends Error {
	constructor(key: string, options?: ErrorOptions) {
		super(`No element with the key "${key}" has been created`, options);
	}
}
