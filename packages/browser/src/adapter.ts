import { ApplicationAdapter } from '@sienar/app';

/**
 * Runs a Sienar web client application
 */
export class BrowserApplicationAdapter extends ApplicationAdapter {
	/**
	 * @inheritDoc
	 */
	async run(): Promise<void> {
		console.log('hello from the client');
	}
}
