## Development Guide

### Prerequisites
- **Node.js**: `>=24` (pinned to `24` in `.nvmrc`)
- **Yarn**: `4.18.1` (managed via Corepack / `packageManager`)

### Setup
```bash
$ git clone https://github.com/jeff-k-zhou/react-bootstrap-table-ng.git
$ cd react-bootstrap-table-ng
$ yarn install
```

### Build & Lint
```bash
$ yarn build
$ yarn lint
```

### Launch Storybook
We use [Storybook](https://storybook.js.org/) to list our examples with hot reload from source code.

```bash
$ yarn storybook
```

### Testing
```bash
$ yarn test
$ yarn test:watch     # for watch mode
$ yarn test:coverage  # generate coverage report
```

### Accessibility Testing
We maintain WCAG 2.1 compliance using automated testing tools.

#### Unit Level (jest-axe)
```bash
$ yarn jest accessibility.test.tsx
```

#### Integration Level (axe-playwright)
To run accessibility audits against all Storybook stories:
```bash
$ yarn storybook:test
```

