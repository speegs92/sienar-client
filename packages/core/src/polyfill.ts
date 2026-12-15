defineSymbol('dispose', 'Symbol.dispose');
defineSymbol('asyncDispose', 'Symbol.asyncDispose');
defineSymbol('hasInstance', 'Symbol.instanceof');
defineSymbol('metadata', 'Symbol.metadata');

function defineSymbol(name: string, description: string) {
	if (!(name in Symbol)) {
		Object.defineProperty(Symbol, name, {
			value: Symbol(description),
			writable: false,
			enumerable: false,
			configurable: false,
		});
	}
}
