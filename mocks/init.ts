// MSW initialization module
let mswReady: Promise<void>;

if (__DEV__) {
  mswReady = (async () => {
    await import('../msw.polyfills');
    const { server } = await import('./server');
    server.listen();
  })();
} else {
  mswReady = Promise.resolve();
}

export { mswReady };
