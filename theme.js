// Sets the colour theme before the first paint, so a reload in dark mode never flashes white.
// Same key and values as src/app/services/theme.ts, which takes over once the app has started.
(function () {
  var choice = null;
  try { choice = localStorage.getItem('database-tools-theme'); } catch (error) { /* Storage blocked: follow the device. */ }
  var dark = choice === 'dark' || (choice !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
