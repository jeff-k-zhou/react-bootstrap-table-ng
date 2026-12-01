/* eslint-disable import-x/no-anonymous-default-export */
import React, { useRef } from "react";

import BootstrapTable from "../../../react-bootstrap-table-ng";
import filterFactory from "../../../react-bootstrap-table-ng-filter";
import paginationFactory from "../../../react-bootstrap-table-ng-paginator";
import Code from "../components/common/code-block";

import "../../../react-bootstrap-table-ng-filter/style/react-bootstrap-table-ng-filter.scss";
import "../../../react-bootstrap-table-ng-paginator/style/react-bootstrap-table-ng-paginator.scss";
import "../../../react-bootstrap-table-ng-toolkit/style/react-bootstrap-table-ng-toolkit.scss";
import "../../../react-bootstrap-table-ng/style/react-bootstrap-table-ng.scss";
import "./stylesheet/storybook.scss";
import "./stylesheet/tomorrow.min.css";

interface BasicTableProps {
  mode?: any;
  id?: any;
  classes?: any;
  headerWrapperClasses?: any;
  bodyClasses?: any;
  wrapperClasses?: any;
  data?: any;
  caption?: any;
  columns?: any;
  selectRow?: any;
  expandRow?: any;
  sourceCode?: any;
  striped?: any;
  hover?: any;
  condensed?: any;
  bordered?: any;
  noDataIndication?: any;
  tabIndexCell?: any;
  rowIdPrefix?: string;
}

const BasicTable: React.FC<BasicTableProps> = ({
  mode,
  id,
  classes,
  headerWrapperClasses,
  bodyClasses,
  wrapperClasses,
  data,
  caption,
  columns,
  selectRow,
  expandRow,
  sourceCode,
  striped,
  hover,
  condensed,
  bordered,
  noDataIndication,
  tabIndexCell,
  rowIdPrefix,
}) => {
  const node = useRef<any>(null);

  const handleGetCurrentData = () => {
    if (node.current) console.log(node.current.table.props.data);
  };

  const handleGetSelectedData = () => {
    if (node.current) console.log(node.current.selectionContext.selected);
  };

  const handleGetExpandedData = () => {
    if (node.current) console.log(node.current.rowExpandContext.state.expanded);
  };

  const handleGetCurrentPage = () => {
    if (node.current) console.log(node.current.paginationContext.currPage);
  };

  const handleGetCurrentSizePerPage = () => {
    if (node.current) console.log(node.current.paginationContext.currSizePerPage);
  };

  const handleGetCurrentSortColumn = () => {
    if (node.current) console.log(node.current.sortContext.state.sortColumn);
  };

  const handleGetCurrentSortOrder = () => {
    if (node.current) console.log(node.current.sortContext.state.sortOrder);
  };

  const handleGetCurrentFilter = () => {
    if (node.current) console.log(node.current.filterContext.currFilters);
  };

  switch (mode) {
    case "idAndClass":
      return (
        <div>
          <h4> Customized table ID </h4>
          <BootstrapTable id={id} keyField="id" data={data} columns={columns} />

          <h4> Customized table row ID </h4>
          <BootstrapTable id={id} keyField="id" data={data} columns={columns} rowIdPrefix={rowIdPrefix} />

          <h4> Customized table className </h4>
          <BootstrapTable
            classes={classes}
            keyField="id"
            data={data}
            columns={columns}
          />

          <h4> Customized thead className </h4>
          <BootstrapTable
            headerWrapperClasses={headerWrapperClasses}
            keyField="id"
            data={data}
            columns={columns}
          />

          <h4> Customized tbody className </h4>
          <BootstrapTable
            bodyClasses={bodyClasses}
            keyField="id"
            data={data}
            columns={columns}
          />

          <h4> Customized wrapper className </h4>
          <BootstrapTable
            wrapperClasses={wrapperClasses}
            keyField="id"
            data={data}
            columns={columns}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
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
            keyField="id"
            data={data}
            caption="Plain text header"
            columns={columns}
          />
          <BootstrapTable
            keyField="id"
            data={data}
            caption={<Caption />}
            columns={columns}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
    case "exposedAPI":
      return (
        <div>
          <button className="btn btn-default" onClick={handleGetCurrentData}>
            Get Current Display Rows
          </button>
          <button className="btn btn-default" onClick={handleGetSelectedData}>
            Get Current Selected Rows
          </button>
          <button className="btn btn-default" onClick={handleGetExpandedData}>
            Get Current Expanded Rows
          </button>
          <button className="btn btn-default" onClick={handleGetCurrentPage}>
            Get Current Page
          </button>
          <button
            className="btn btn-default"
            onClick={handleGetCurrentSizePerPage}
          >
            Get Current Size Per Page
          </button>
          <button
            className="btn btn-default"
            onClick={handleGetCurrentSortColumn}
          >
            Get Current Sort Column
          </button>
          <button
            className="btn btn-default"
            onClick={handleGetCurrentSortOrder}
          >
            Get Current Sort Order
          </button>
          <button className="btn btn-default" onClick={handleGetCurrentFilter}>
            Get Current Filter Information
          </button>
          <BootstrapTable
            ref={node}
            keyField="id"
            data={data}
            columns={columns}
            filter={filterFactory()}
            pagination={paginationFactory()}
            selectRow={{ mode: "checkbox", clickToSelect: true }}
            expandRow={expandRow}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
    default:
      return (
        <div>
          <BootstrapTable
            id={id}
            classes={classes}
            headerWrapperClasses={headerWrapperClasses}
            bodyClasses={bodyClasses}
            wrapperClasses={wrapperClasses}
            keyField="id"
            data={data}
            caption={caption}
            columns={columns}
            selectRow={selectRow}
            expandRow={expandRow}
            striped={striped}
            hover={hover}
            condensed={condensed}
            bordered={bordered}
            noDataIndication={noDataIndication}
            tabIndexCell={tabIndexCell}
          />
          <Code>{sourceCode}</Code>
        </div>
      );
  }
};

export default BasicTable;
