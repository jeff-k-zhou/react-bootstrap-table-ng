/* eslint-disable import-x/no-anonymous-default-export */
import React from "react";

import BootstrapTable from "../../../react-bootstrap-table-ng";
import Code from "../components/common/code-block";

import "../../../react-bootstrap-table-ng-filter/style/react-bootstrap-table-ng-filter.scss";
import "../../../react-bootstrap-table-ng-paginator/style/react-bootstrap-table-ng-paginator.scss";
import "../../../react-bootstrap-table-ng-toolkit/style/react-bootstrap-table-ng-toolkit.scss";
import "../../../react-bootstrap-table-ng/style/react-bootstrap-table-ng.scss";
import "./stylesheet/storybook.scss";
import "./stylesheet/tomorrow.min.css";

interface WorkOnHeaderColumnsProps {
  data?: any[];
  columns?: any[];
  sourceCode?: string;
  filter?: any;
  defaultSorted?: any;
  header?: any;
  headerClasses?: any;
}

export default ({
  data,
  columns,
  sourceCode,
  filter,
  defaultSorted,
  header,
  headerClasses,
}: WorkOnHeaderColumnsProps) => (
  <div>
    {header}
    <BootstrapTable
      keyField="id"
      data={data}
      columns={columns}
      filter={filter}
      defaultSorted={defaultSorted}
      headerClasses={headerClasses}
    />
    <Code>{sourceCode}</Code>
  </div>
);
