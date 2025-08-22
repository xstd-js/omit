[![npm (scoped)](https://img.shields.io/npm/v/@xstd/omit.svg)](https://www.npmjs.com/package/@xstd/omit)
![npm](https://img.shields.io/npm/dm/@xstd/omit.svg)
![NPM](https://img.shields.io/npm/l/@xstd/omit.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/omit.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/omit

Omit implementation.

## 📦 Installation

```shell
yarn add @xstd/omit
# or
npm install @xstd/omit --save
```

## 📜 Documentation

```ts
declare function omit<GInput, GKey extends keyof any>(
  input: GInput,
  keys: Iterable<GKey>,
): Omit<GInput, GKey>
```
