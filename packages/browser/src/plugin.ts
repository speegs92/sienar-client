import { Application, ApplicationAdapter, Plugin } from '@sienar/app';
import { BrowserApplicationAdapter } from './index.ts';

/**
 * Orchestrates browser application services
 */
export class BrowserPlugin extends Plugin {
	/**
	 * @inheritDoc
	 */
	execute(app: Application): void {
		app.container.addSingletonImplementation(ApplicationAdapter, BrowserApplicationAdapter);
	}
}
