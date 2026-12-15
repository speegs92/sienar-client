/**
 * Documents a <code>dispose()</code> method on the implementing type
 */
export interface Disposable {
	/**
	 * Disposes any unmanaged resources
	 */
	[Symbol.dispose](): void;
}

/**
 * A concrete type against which runtime checks can verify the implementation of the <code>Disposable</code> interface
 */
export const Disposable = {
	[Symbol.hasInstance](x: any): x is Disposable {
		return typeof x[Symbol.dispose] === 'function';
	}
}

/**
 * Documents a <code>disposeAsync()</code> method on the implementing type
 */
export interface AsyncDisposable {
	/**
	 * Asynchronously disposes any unmanaged resources
	 */
	[Symbol.asyncDispose](): Promise<void>;
}

/**
 * A concrete type against which runtime checks can verify the implementation of the <code>AsyncDisposable</code> interface
 */
export const AsyncDisposable = {
	[Symbol.hasInstance](x: any): x is AsyncDisposable {
		return typeof x[Symbol.asyncDispose] === 'function';
	}
}

/**
 * A concrete class constructor with any number of arguments
 */
export type ConcreteConstructor<T> = new (...args: any) => T;

/**
 * An abstract class constructor with any number of arguments
 */
export type AbstractConstructor<T> = (abstract new (...args: any) => T);

/**
 * A concrete or abstract class constructor with any number of arguments
 */
export type Constructor<T> = ConcreteConstructor<T> | AbstractConstructor<T>;
