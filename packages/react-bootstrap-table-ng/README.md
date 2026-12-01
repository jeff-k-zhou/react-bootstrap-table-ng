# react-bootstrap-table-ng

Maintenance fork of [`react-bootstrap-table-nextgen`](https://github.com/TerrenceMiao/react-bootstrap-table-nextgen) / npm package [`react-bootstrap-table-nextgen`](https://www.npmjs.com/package/react-bootstrap-table-nextgen), which is a fork of [`react-bootstrap-table2`](https://github.com/react-bootstrap-table/react-bootstrap-table2) / npm package [`react-bootstrap-table-next`](https://www.npmjs.com/package/react-bootstrap-table-next) created by Allen Fang.

The goal of this fork is to provide stable version to supports React 18+ and Bootstrap 4+ with modern React 18+ features such as hooks, context, etc.

## Changes on top of [`react-bootstrap-table-next`] and [`react-bootstrap-table-nextgen`]

- Support React 18 and React 19
- Support Bootstrap 3.x up to 3.4.1, Bootstrap 4.x up to 4.6.2, and Bootstrap 5.x up to 5.3.9
- Converted PropTypes to typescript types, and removed prop-types from dependency.
- Replaced all class components with functional components
- Added hooks and context API to support modern React features
- Added column resize functionality
- Added cell expand functionality, i.e. showing full text when hover ellipsis cell
- Added pagination jump control functionality, allowing users to jump to a specific page by typing the page number.
- Added row id prefix functionality to provide stable identifiers for integration with external libraries.
- Converted all test cases from Enzyme to React Testing Library (RTL), Removed Enzyme related dependencies
- Updated most dependencies to their latest stable versions to fix vulnerabilities
- Upgraded Storybook to 10.6.9
- Upgraded Yarn to 4.18.1
- Migrated ESLint from v9 to v10

## Release Notes

https://github.com/jeff-k-zhou/react-bootstrap-table-ng/releases

## React and Bootstrap compatibility

See the below table on which version of react-bootstrap-table-ng you should be using in your project.

<table>
  <thead>
    <tr>
      <th rowspan="2">react-bootstrap-table-ng</th>
      <th colspan="3">Compatible react/bootstrap/react-bootstrap versions</th>
    </tr>
    <tr>
      <th>react</th>
      <th>bootstrap</th>
      <th>react-bootstrap</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="3">5.19.x</td>
      <td rowspan="3">18.x - 19.x</td>
      <td>5.x</td>
      <td>2.x</td>
    </tr>
    <tr>
      <td>4.x</td>
      <td>1.x</td>
    </tr>
    <tr>
      <td>3.x</td>
      <td>0.33.x</td>
    </tr>
    <tr>
      <td rowspan="2">4.19.x</td>
      <td rowspan="2">18.x - 19.x</td>
      <td>4.x</td>
      <td>1.x</td>
    </tr>
    <tr>
      <td>3.x</td>
      <td>0.33.x</td>
    </tr>
    <tr>
      <td rowspan="2">4.18.x</td>
      <td rowspan="2">18.x</td>
      <td>4.x</td>
      <td>1.x</td>
    </tr>
    <tr>
      <td>3.x</td>
      <td>0.33.x</td>
    </tr>
  </tbody>
</table>

## Usage

### Installation

```sh
npm install react-bootstrap-table-ng --save
```

### Include CSS

> react-bootstrap-table-ng needs you to add bootstrap css in your application firstly.

```js
// es5
require("react-bootstrap-table-ng/dist/react-bootstrap-table-ng.min.css");

// es6
import "react-bootstrap-table-ng/dist/react-bootstrap-table-ng.min.css";
```

### Your First Table

```js
import BootstrapTable from 'react-bootstrap-table-ng';

const products = [ ... ];
const columns = [{
  dataField: 'id',
  text: 'Product ID'
}, {
  dataField: 'name',
  text: 'Product Name'
}, {
  dataField: 'price',
  text: 'Product Price'
}];

export default () =>
  <BootstrapTable keyField='id' data={ products } columns={ columns } />
```

### More Examples

[Live Demo](https://jeff-k-zhou.github.io/react-bootstrap-table-ng/storybook/index.html)
