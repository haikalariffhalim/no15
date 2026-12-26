/**
 * Version API function
 */

import { native } from "../loader";

/**
 * Get the native library version
 */
export function version(): string {
	return native.version();
}
