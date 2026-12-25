import { type ConcreteConstructor } from '@sienar/core';
import { type Component, type Renderer } from '@sienar/rendering';

type ComponentConstructor = ConcreteConstructor<Component>;

export function jsx(
	tag: string | ComponentConstructor,
	props: Record<string, any> | null,
	key?: string
): JSX.Element {
	const { children, ...restProps } = props || {};
	// const normalizedChildren = normalizeChildren(children);

	// 1. Class Component
	if (typeof tag === 'function') {
		return r => {
			r.openComponent(tag);
			r.addAttributes(restProps);
			r.closeComponent();
		};

		// const componentProps = { ...restProps, children: normalizedChildren };
		// let instance: ComponentBase;
		//
		// return h('!', {
		// 	key,
		// 	hook: {
		// 		init(vnode) {
		// 			// Swap this `new tag()` with your DI container resolution later
		// 			instance = new tag();
		// 			(vnode.data as any)._instance = instance;
		//
		// 			const rendered = instance._mount(componentProps);
		// 			Object.assign(vnode, rendered);
		// 			(instance as any)._vnode = vnode;
		// 		},
		// 		prepatch(oldVnode, newVnode) {
		// 			instance = (oldVnode.data as any)._instance;
		// 			(newVnode.data as any)._instance = instance;
		//
		// 			// Copy current DOM reference before updating props
		// 			newVnode.elm = oldVnode.elm;
		// 			instance._updateProps(componentProps);
		// 		},
		// 		destroy() {
		// 			instance?._unmount();
		// 		},
		// 	},
		// });
	}

	// 2. Standard HTML Element

	return r => {
		r.openElement(tag);
		r.addAttributes(restProps);

		// for (const [propName, value] of Object.entries(restProps)) {
		// 	if (propName.startsWith('on') && typeof value === 'function') {
		// 		const eventName = propName.slice(2).toLowerCase();
		//
		// 		on[eventName] = owner
		// 			? async (...args: any[]) => {
		// 				await value(...args);
		// 				owner.stateHasChanged();
		// 			} : value;
		// 	} else if (propName === 'className' || propName === 'class') {
		// 		vnodeData.props = { ...vnodeData.props, className: value };
		// 	} else if (propName === 'style' && typeof value === 'object') {
		// 		vnodeData.style = value;
		// 	} else {
		// 		attrs[propName] = value;
		// 	}
		// }

		// rtb.addAttributes(attrs);
		r.closeElement();
	};
}

export const jsxs = jsx;

export function Fragment({ children }: { children?: any }) {
	return normalizeChildren(children);
}

function normalizeChildren(children: any): (JSX.Element | string)[] {
	if (children == null || typeof children === 'boolean') return [];
	if (Array.isArray(children)) {
		return children.flatMap(normalizeChildren);
	}
	if (typeof children === 'string' || typeof children === 'number') {
		return [String(children)];
	}
	return [children];
}

export namespace JSX {
	export type Element = Renderer;

	export interface ElementClass<T extends Record<string, any>> extends Component<T> {}

	export interface ElementAttributesProperty {
		props: {};
	}

	export interface ElementChildrenAttribute {
		children: {};
	}

	export interface IntrinsicElements {
		[elemName: string]: any;
	}
}
