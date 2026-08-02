		
		## ForEach
		
```ts
		if (!sourceBinary) { console.error("Could not find native binary. Tried:"); 
			
			possiblePaths.forEach((p) => console.error(${p})); 
			
			console.error("\nMake sure no15 is installed: bun add no15"); 
			
			process.exit(1); }
```
		
		This will omit error because ForEach expects a callback that returns void, but an 
		arrow function without braces implicitly returns the value of console.error(...).
		
		Even though console.error() returns undefined, the callback is still syntactically returning something, 
		and some lint rules (such as array-callback-return or stricter TypeScript ESLint rules) don't like that.
		
		Instead, use a block body:
		
```ts
		
		possiblePaths.forEach((p) => {
			console.error(p);
		});
		
		or 
		
		for (const p of possiblePaths) {
			console.error(p);
		}
		
```
		
		for side effects like logging, for...of is generally the cleaner choice:
		
```ts
		
		if (!sourceBinary) {
			console.error(" Could not find native binary. Tried:");
		
			for (const p of possiblePaths) {
				console.error(p);
			}
		
			console.error("\nMake sure no15 is installed: bun add no15");
			process.exit(1);
		}
		
```
		These two callbacks are different:
		
```ts
		// Implicit return
		possiblePaths.forEach((p) => console.error(p));
		// Equivalent to:
		possiblePaths.forEach((p) => {
			return console.error(p);
		});
		
		VS
		
		// No return
		possiblePaths.forEach((p) => {
			console.error(p);
		});
		
```
