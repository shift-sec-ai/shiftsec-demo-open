# Vue 3.5.46

The browser runtime and MIT license come from the [official npm archive](https://registry.npmjs.org/vue/-/vue-3.5.46.tgz). The demo serves both the runtime and the application from its own origin.

To compare the runtime with the published file, run this command from this directory.

```sh
curl -fsSL https://registry.npmjs.org/vue/-/vue-3.5.46.tgz |
  tar -xzO package/dist/vue.runtime.esm-browser.prod.js |
  cmp - vue.runtime.esm-browser.prod.js
```
