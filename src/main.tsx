import { Application } from '@sienar/app';
import { BrowserPlugin, BrowserRenderManager } from '@sienar/browser';
import { Component, type Renderer } from '@sienar/rendering';

class TestComponent extends Component {
	public render(): Renderer {
		return <div class='hello-world'>Hello, world!</div>;
	}

}

const c = new TestComponent();
const output = c.render();
const r = new BrowserRenderManager();
output(r);
console.log(r.build());

// await Application
// 	.create()
// 	.addPlugin(BrowserPlugin)
// 	.run();
