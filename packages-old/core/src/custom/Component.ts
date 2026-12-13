import type { RenderTreeBuilder } from './rendering.ts';

export abstract class Component {
	protected attributes: Record<string, any> = {};

	public abstract render(rtb: RenderTreeBuilder): void;

	public setParameters(parameters: Record<string, any>): void {
		for (const key of Object.keys(parameters)) {
			if (key in this) {
				this[key] = parameters[key];
			}
		}
	}
}
