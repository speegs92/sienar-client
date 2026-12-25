import { type Renderer, RenderManager } from './rendering.ts';
import { Inject } from '@sienar/di';

export abstract class Component<T extends Record<string, any> = Record<string, any>> {
	@Inject(RenderManager)
	private _r: RenderManager = null!;

	protected parameters: T = {} as T;
	protected hasRendered: boolean = false;

	// region Lifecycle hooks

	/**
	 * Executed once when a component is initialized
	 *
	 * @protected
	 */
	protected onInitialized(): void | Promise<void> {}

	/**
	 * Executed each time the component's parameters are set
	 *
	 * @param changed The properties which were changed
	 * @protected
	 */
	protected onParametersSet(changed: string[]): void | Promise<void> {}

	/**
	 * Executed after each render cycle is completed
	 *
	 * @protected
	 */
	protected onAfterRender(): void {}

	protected stateHasChanged(): void {}

	// endregion

	protected abstract render(): Renderer;

	// region Internals

	public async _setParameters(parameters: T): Promise<void> {
		const changed: string[] = [];

		for (let p of Object.keys(parameters)) {
			if (this.parameters[p] !== parameters[p]) {
				Object.defineProperty(this.parameters, p, parameters[p]);
				changed.push(p);
			}
		}

		if (changed.length > 0) {
			await this.onParametersSet(changed);
			this.stateHasChanged();
		}
	}

	public async _mount(): Promise<void> {

	}

	// endregion
}
