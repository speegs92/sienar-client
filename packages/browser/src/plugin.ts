import { Application, ApplicationAdapter, Plugin } from '@sienar/app';
import { RenderManager } from '@sienar/rendering';
import { BrowserApplicationAdapter } from './adapter.ts';
import { BrowserRenderManager } from './rendering.ts';

/**
 * Orchestrates browser application services
 */
export class BrowserPlugin extends Plugin {
	/**
	 * @inheritDoc
	 */
	execute(app: Application): void {
		app.container
			.addSingletonImplementation(ApplicationAdapter, BrowserApplicationAdapter)
			.addSingletonImplementation(RenderManager, BrowserRenderManager);
	}
}
