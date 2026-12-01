import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SelectionCell from "../../src/row-selection/selection-cell";
import { BootstrapContext } from "../../src/contexts/bootstrap";

describe("<SelectionCell />", () => {
  const mode = "checkbox";
  const rowIndex = 1;


  describe("handleClick", () => {
    const rowKey = 1;
    const selected = true;

    it("should call onRowSelect callback when not disabled", () => {
      const mockOnRowSelect = jest.fn();
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                selected
                rowKey={rowKey}
                mode={mode}
                rowIndex={rowIndex}
                onRowSelect={mockOnRowSelect}
              />
            </tr>
          </tbody>
        </table>
      );
      fireEvent.click(screen.getByRole(mode));
      expect(mockOnRowSelect).toHaveBeenCalledWith(rowKey, !selected, rowIndex, expect.anything());
    });

    it("should not call onRowSelect callback when disabled", () => {
      const mockOnRowSelect = jest.fn();
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                selected
                rowKey={rowKey}
                mode={mode}
                rowIndex={rowIndex}
                onRowSelect={mockOnRowSelect}
                disabled
              />
            </tr>
          </tbody>
        </table>
      );
      fireEvent.click(screen.getByRole(mode));
      expect(mockOnRowSelect).not.toHaveBeenCalled();
    });

    it("should call onRowSelect with correct parameters for radio", () => {
      const mockOnRowSelect = jest.fn();
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                selected
                rowKey={rowKey}
                mode="radio"
                rowIndex={rowIndex}
                onRowSelect={mockOnRowSelect}
              />
            </tr>
          </tbody>
        </table>
      );
      fireEvent.click(screen.getByRole("radio"));
      expect(mockOnRowSelect).toHaveBeenCalledWith(rowKey, true, rowIndex, expect.anything());
    });

    it("should call onRowSelect with correct parameters for checkbox", () => {
      const mockOnRowSelect = jest.fn();
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={rowKey}
                mode="checkbox"
                rowIndex={rowIndex}
                selected
                onRowSelect={mockOnRowSelect}
              />
            </tr>
          </tbody>
        </table>
      );
      fireEvent.click(screen.getByRole("checkbox"));
      expect(mockOnRowSelect).toHaveBeenCalledWith(rowKey, false, rowIndex, expect.anything());
    });
  });

  describe("render", () => {
    const selected = true;

    it("should render component correctly", () => {
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={1}
                mode={mode}
                rowIndex={rowIndex}
                selected={selected}
              />
            </tr>
          </tbody>
        </table>
      );
      const cell = screen.getByRole("cell");
      expect(cell).toBeInTheDocument();
      const input = cell.querySelector("input");
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute("type", mode);
      expect(input).toBeChecked();
    });

    it("should render component with disabled attribute", () => {
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={1}
                mode={mode}
                rowIndex={rowIndex}
                selected={selected}
                disabled
              />
            </tr>
          </tbody>
        </table>
      );
      const input = screen.getByRole("cell").querySelector("input");
      expect(input).toBeDisabled();
    });

    it("should render selectionRenderer correctly", () => {
      const DummySelection = () => <div data-testid="dummy" />;
      const selectionRenderer = jest.fn().mockReturnValue(<DummySelection />);
      render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={1}
                mode={mode}
                rowIndex={rowIndex}
                selected={selected}
                selectionRenderer={selectionRenderer}
              />
            </tr>
          </tbody>
        </table>
      );
      expect(screen.getByTestId("dummy")).toBeInTheDocument();
      expect(selectionRenderer).toHaveBeenCalledTimes(1);
      expect(selectionRenderer).toHaveBeenCalledWith({
        mode,
        checked: selected,
        disabled: false,
        rowindex: rowIndex,
        rowkey: 1,
      });
    });

    it("should render component with bootstrap4 class when bootstrap4 context is true", () => {
      render(
        <BootstrapContext.Provider value={{ bootstrap4: true }}>
          <table>
            <tbody>
              <tr>
                <SelectionCell
                  rowKey={1}
                  mode={mode}
                  rowIndex={rowIndex}
                  selected={selected}
                />
              </tr>
            </tbody>
          </table>
        </BootstrapContext.Provider>
      );
      const cell = screen.getByRole("cell");
      expect(cell.querySelector(".selection-input-4")).toBeInTheDocument();
    });

    it("should render component with bootstrap5 class when bootstrap5 context is true", () => {
      render(
        <BootstrapContext.Provider value={{ bootstrap5: true }}>
          <table>
            <tbody>
              <tr>
                <SelectionCell
                  rowKey={1}
                  mode={mode}
                  rowIndex={rowIndex}
                  selected={selected}
                />
              </tr>
            </tbody>
          </table>
        </BootstrapContext.Provider>
      );
      const cell = screen.getByRole("cell");
      expect(cell.querySelector(".selection-input-5")).toBeInTheDocument();
    });

    /* eslint-disable jsx-a11y-x/tabindex-no-positive */
    it("handles selectColumnStyle as function and object, and custom tabIndex", () => {
      const styleFn = jest.fn().mockReturnValue({ backgroundColor: "red" });
      const { rerender } = render(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={1}
                mode={mode}
                rowIndex={rowIndex}
                selected={selected}
                selectColumnStyle={styleFn}
                tabIndex={3}
              />
            </tr>
          </tbody>
        </table>
      );
      expect(styleFn).toHaveBeenCalledWith({
        checked: selected,
        disabled: undefined,
        rowindex: rowIndex,
        rowkey: 1,
      });
      const input = screen.getByRole("checkbox");
      expect(input).toHaveAttribute("tabindex", "3");

      // Rerender with style object
      rerender(
        <table>
          <tbody>
            <tr>
              <SelectionCell
                rowKey={1}
                mode={mode}
                rowIndex={rowIndex}
                selected={selected}
                selectColumnStyle={{ color: "blue" }}
              />
            </tr>
          </tbody>
        </table>
      );
      const cell = screen.getByRole("cell");
      expect(cell.style.color).toBe("blue");
    });
    /* eslint-enable jsx-a11y-x/tabindex-no-positive */
  });
});
