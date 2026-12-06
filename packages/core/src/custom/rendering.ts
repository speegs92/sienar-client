// import { h, type VNode } from 'snabbdom';
import type { Component } from './Component.ts';

/**
 * Builds the render tree for the
 */
export interface RenderTreeBuilder {
	openElement(el: string): void;
	addAttributes(attrs: Record<string, any>): void;
	closeElement(): void;
	openComponent(component: Function): void;
	addParameters(parameters: Record<string, any>): void;
	closeComponent(): void;
	addChildContent<T>(childContent: RenderFragment<T>|RenderFragment<T>[]): void;
	build(): Node;
}

export class SienarRenderTreeBuilder implements RenderTreeBuilder {
	#nodes: NodeBuilder[] = [];
	#nodeIndex = -1;
	#components: Component[] = [];
	#componentIndex = -1;

	openElement(el: string): void {
		const node = el === '' ? document.createDocumentFragment() : document.createElement(el);
		this.#nodes[++this.#nodeIndex] = el === '' ? new FragmentNodeBuilder() : new MarkupNodeBuilder();
	}

	addAttributes(attrs: Record<string, any>): void {
		const node = this.#nodes[this.#nodeIndex];
		if (node instanceof DocumentFragment) {
			return;
		}

		for (const attr of Object.keys(attrs)) {
			(node as HTMLElement).setAttribute(attr, String(attrs[attr]));
		}
	}

	closeElement(): void {
		const currentIndex = this.#nodeIndex--;
		if (currentIndex > 0) {
			this.#nodes[this.#nodeIndex].appendChild(this.#nodes[currentIndex]);
		}
	}

	openComponent(component: new () => Component): void {
		const instance: Component = new component();
		this.#components[++this.#componentIndex] = instance;
	}

	addParameter(name: string, value: any): void {

	}

	addParameters(parameters: Record<string, any>): void {

	}

	closeComponent(): void {

	}

	addChildContent<T>(childContent: RenderFragment<T>|RenderFragment<T>[]): void {

	}

	build(): Node {

	}
}

export interface NodeBuilder {
	open(instance: any): void;
	addParameters(parameters: Record<string, any>): void;
	append<T = undefined>(childContent: RenderFragment<T>, arg: T): void;
	build(): Node;
}

export class FragmentNodeBuilder implements NodeBuilder {
	#node: DocumentFragment = null!;
	#rtb: RenderTreeBuilder;

	constructor(rtb: RenderTreeBuilder) {
		this.#rtb = rtb;
	}

	open(_: any): void {
		this.#node = document.createDocumentFragment();
	}

	addParameters(_: Record<string, any>): void {}

	append<T = undefined>(childContent: RenderFragment<T>, arg: T): void {
		const node= childContent(arg)(this.#rtb);
		this.#node.appendChild(node);
	}

	build(): Node {
		return this.#node;
	}
}

export class MarkupNodeBuilder implements NodeBuilder {
	#node: HTMLElement = null!;
	#rtb: RenderTreeBuilder;

	constructor(rtb: RenderTreeBuilder) {
		this.#rtb = rtb;
	}

	open(el: any): void {
		this.#node = document.createElement(el);
	}

	addParameters(parameters: Record<string, any>): void {
		for (let key of Object.keys(parameters)) {
			this.#node.setAttribute(key, String(parameters[key]));
		}
	}

	append<T = undefined>(childContent: RenderFragment<T>, arg: T): void {
		const node= childContent(arg)(this.#rtb);
		this.#node.appendChild(node);
	}

	build(): Node {
		return this.#node;
	}
}

export interface RenderFragment<T = undefined> {
	(arg: T): (rtb: RenderTreeBuilder) => Node;
}
