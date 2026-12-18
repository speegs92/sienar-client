import { Application } from '@sienar/app';
import { BrowserPlugin } from '@sienar/browser';

await Application
	.create()
	.addPlugin(BrowserPlugin)
	.run();
