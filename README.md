# Better Studio Widget Starter — LitElement + TypeScript

A starter kit for building **Better Studio widgets** using [LitElement](https://lit.dev/) and TypeScript.

`my-element` is the reference example widget — a patient banner that demonstrates the full Better Studio widget interface.

---

## Setup

```bash
npm i
```

---

## Building a widget

Compile TypeScript and bundle to a single IIFE file:

```bash
npm run build:element -- --environment INPUT:<widget-name>
```

`<widget-name>` must be the filename of your widget **without the `.ts` extension**.
For example, `src/my-element.ts` → `INPUT:my-element`:

```bash
npm run build:element -- --environment INPUT:my-element
```

Output lands in `dist/<widget-name>.bundled.js`. This file can be uploaded directly to Better Studio.

When Better Studio prompts for the widget selector, enter the custom element tag name defined in `@customElement(...)` in your widget source — e.g. `@customElement('my-element')` → selector `my-element`.

---

## Better Studio widget interface

Every widget must implement two things:

### 1. `descriptor` (static metadata)

Exposed as a reflected property so Better Studio can introspect the widget's data schema at runtime:

```ts
@property({type: Object, reflect: true})
get descriptor() {
  return { ...descriptor };
}

export const descriptor = {
  valueModel: {
    type: 'object',
    objectModel: {
      someField: { type: 'string', metadata: { title: 'Some Field' } },
      viewConfig: {
        type: 'object',
        objectModel: {
          someFlag: { type: 'boolean', input: ['static'], metadata: { title: 'Some Flag' } },
        }
      }
    }
  }
};
```

`input: ['static']` marks a field as view-config only (not data-bound).

### 2. `inputData` setter + `outputData` emitter

```ts
@property({type: Object})
set inputData(value: { ... } | undefined) {
  // unpack and set internal @state() properties
}
```

Output is emitted via two CustomEvents (dispatch both for compatibility):

```ts
this.dispatchEvent(new CustomEvent('output-data', { detail: value, bubbles: true, composed: true }));
this.dispatchEvent(new CustomEvent('outputAction', { detail: value, bubbles: true, composed: true }));
```

The `outputData` schema must match the `inputData` schema.

---

## Project scripts

| Command | Description |
|---|---|
| `npm run build` | Compile TypeScript only |
| `npm run build:watch` | Watch and recompile |
| `npm run build:element -- --environment INPUT:<name>` | Compile + bundle widget to `dist/` |
| `npm run serve` | Dev server at http://localhost:8000 |
| `npm run lint` | ESLint + lit-analyzer |
| `npm run format` | Prettier |

---

## Dev server

```bash
npm run serve
```

Open `http://localhost:8000/dev/index.html`.
