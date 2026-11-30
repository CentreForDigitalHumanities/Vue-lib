# CDH Vue Lib

The Centre for Digital Humanities (CDH) Vue library is a collection of reusable Vue components and utilities designed for Vue 3 applications developed at the CDH (mainly the Portal Development team). This library is built on top of Bootstrap 5 and FontAwesome 6.

## Installation

If you are using NPM:

```bash
npm install git+https://github.com/CentreForDigitalHumanities/Vue-lib.git
```

If you are using Yarn:

```bash
yarn add git+https://github.com/CentreForDigitalHumanities/Vue-lib.git
```

If you need a specific version, use one of the commands above with the version tag. For example, to install version 0.5.8 with NPM, you can use:

```bash
npm install git+https://github.com/CentreForDigitalHumanities/Vue-lib.git#v0.5.8
```

## Interactive demo

The Nuxt application in `vue-lib-doc` uses an alias to the library's package
in the parent directory. Its exports resolve to `dist`, without creating a
recursive link under `node_modules`. The published library includes only `dist`
and `src`, not the documentation app.

With Node 26 and Yarn 1, install and start the library watcher from the
repository root:

```bash
yarn install
yarn dev
```

In a second terminal, install and start the documentation app:

```bash
cd vue-lib-doc
yarn install
yarn dev
```

Open `http://localhost:3000` to view the interactive demo. Keep the library
watcher running so changes to the library are rebuilt in `dist`. For a
one-off documentation build, run `yarn build` in the repository root before
running `yarn build` in `vue-lib-doc`.


