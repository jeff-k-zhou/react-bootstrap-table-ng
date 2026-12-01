/* eslint-disable import-x/no-anonymous-default-export */
import React from "react";

import BootstrapTable from "../../../react-bootstrap-table-ng";
import ToolkitProvider, {
  CSVExport,
  ColumnToggle,
  Search,
} from "../../../react-bootstrap-table-ng-toolkit";
import Code from "../components/common/code-block";

import "../../../react-bootstrap-table-ng-filter/style/react-bootstrap-table-ng-filter.scss";
import "../../../react-bootstrap-table-ng-paginator/style/react-bootstrap-table-ng-paginator.scss";
import "../../../react-bootstrap-table-ng-toolkit/style/react-bootstrap-table-ng-toolkit.scss";
import "../../../react-bootstrap-table-ng/style/react-bootstrap-table-ng.scss";
import "./stylesheet/storybook.scss";
import "./stylesheet/tomorrow.min.css";

interface Bootstrap5Props {
  mode?: any;
  data?: any;
  columns?: any;
  sourceCode?: any;
  defaultSorted?: any;
  selectRow?: any;
  pagination?: any;
}

export default ({
  mode,
  data,
  columns,
  sourceCode,
  defaultSorted,
  selectRow,
  pagination,
}: Bootstrap5Props) => {
  switch (mode) {
    case "caption":
      const Caption = () => (
        <h3
          style={{
            borderRadius: "0.25em",
            textAlign: "center",
            color: "purple",
            border: "1px solid purple",
            padding: "0.5em",
          }}
        >
          Component as Header
        </h3>
      );
      return (
        <div>
          <BootstrapTable
            bootstrap5
            keyField="id"
            data={data}
            caption="Plain text header"
            columns={columns}
          />
          <BootstrapTable
            bootstrap5
            keyField="id"
            data={data}
            caption={<Caption />}
            columns={columns}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
    case "toggle":
      const { ToggleList } = ColumnToggle;
      return (
        <div>
          <ToolkitProvider
            bootstrap5
            keyField="id"
            data={data}
            columns={columns}
            columnToggle
          >
            {(props: any) => (
              <div>
                <ToggleList {...props.columnToggleProps} />
                <hr />
                <BootstrapTable {...props.baseProps} />
              </div>
            )}
          </ToolkitProvider>
          <Code>{sourceCode}</Code>
        </div>
      );
    case "toolkits":
      const { SearchBar, ClearSearchButton } = Search;
      const { ExportCSVButton } = CSVExport;
      return (
        <div>
          <ToolkitProvider bootstrap5 keyField="id" data={data} columns={columns} search>
            {(props: any) => (
              <div>
                <h3>Input something at below input field:</h3>
                <SearchBar {...props.searchProps} />
                <ClearSearchButton {...props.searchProps} />
                <hr />
                <BootstrapTable {...props.baseProps} />
                <ExportCSVButton {...props.csvProps}>
                  Export CSV!!
                </ExportCSVButton>
              </div>
            )}
          </ToolkitProvider>
          <Code>{sourceCode}</Code>
        </div>
      );
    default:
      return (
        <div>
          <BootstrapTable
            bootstrap5
            keyField="id"
            data={data}
            columns={columns}
            defaultSorted={defaultSorted}
            selectRow={selectRow}
            pagination={pagination}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
  }
};
