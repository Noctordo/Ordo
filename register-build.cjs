// Workers Builds cannot materialize SWC's native binary in its shared cache.
// Preload in Node so the same CommonJS loader is inherited by build workers.
const fs = require('node:fs');
const ts = require('typescript');

Object.defineProperty(require.extensions, '.ts', {
  configurable: true,
  enumerable: true, // resolve extensionless imports such as ./lib/misc
  writable: true,
  value(mod, filename) {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      fileName: filename,
      compilerOptions: {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
        inlineSourceMap: true
      }
    });
    mod._compile(outputText, filename);
  }
});
