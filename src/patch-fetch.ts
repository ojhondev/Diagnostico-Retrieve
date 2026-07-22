// Patch to prevent "Cannot set property fetch of #<Window> which has only a getter"
// in sandboxed iframe environments where window.fetch is a read-only getter on the prototype.

try {
  if (typeof window !== 'undefined') {
    const origFetch = window.fetch ? window.fetch.bind(window) : undefined;
    let activeFetch = origFetch;

    const patchTarget = (target: any) => {
      if (!target) return false;
      try {
        const desc = Object.getOwnPropertyDescriptor(target, 'fetch');
        if (desc && !desc.configurable) {
          return false;
        }
        Object.defineProperty(target, 'fetch', {
          get() {
            return activeFetch || (window.fetch ? window.fetch.bind(window) : undefined);
          },
          set(val) {
            if (typeof val === 'function') {
              activeFetch = val;
            }
          },
          configurable: true,
          enumerable: true
        });
        return true;
      } catch {
        return false;
      }
    };

    const targets = [
      window,
      globalThis,
      Window.prototype,
      Object.getPrototypeOf(window),
      self
    ];

    for (const t of targets) {
      if (patchTarget(t)) break;
    }
  }
} catch (err) {
  console.warn('Fetch patch warning:', err);
}

export {};

