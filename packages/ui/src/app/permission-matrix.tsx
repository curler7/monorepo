/**
 * A role-by-capability editor built on native table and checkbox semantics.
 * Every editable cell is named from its row and column headings.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle } from "@remix-run/component";

import { raw } from "@sdxc/u/general";

import { Checkbox } from "../components/checkbox.js";

import { Table } from "./table.js";

/** Props for {@link PermissionMatrix} and its parts. */
export namespace PermissionMatrix {
	/** Native table and layout attributes, including a name for its contents. */
	export interface Props extends Table.Props {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface ScrollProps extends Table.ContainerProps {}
	/** Native `<thead>` attributes and the mix passthrough. */
	export interface HeaderProps extends Table.HeaderProps {}
	/** Native `<tbody>` attributes and the mix passthrough. */
	export interface BodyProps extends Table.BodyProps {}
	/** Native `<tr>` attributes and the mix passthrough. */
	export interface RowProps extends Table.RowProps {}
	/** Native `<th>` attributes and the mix passthrough. */
	export interface CornerProps extends Table.ColumnProps {}
	/** A role heading identified for checkbox name references. */
	export interface ColumnProps extends Omit<Table.ColumnProps, "scope" | "sortDirection"> {
		/** Unique id for checkboxes under this role. */
		id: string;
	}
	/** A capability heading identified for checkbox name references. */
	export interface RowHeaderProps extends Omit<Table.ColumnProps, "scope" | "sortDirection"> {
		/** Unique id for checkboxes in this row. */
		id: string;
	}
	/** Native `<td>` attributes and the mix passthrough. */
	export interface CellProps extends Table.CellProps {}
	/** A native checkbox with an accessible name assembled from both axes. */
	export interface CheckProps extends Omit<
		Checkbox.Props,
		"children" | "role" | "aria-label" | "aria-labelledby"
	> {
		/** Id of the capability heading. */
		rowHeaderId: string;
		/** Id of the role heading. */
		columnHeaderId: string;
		/** Successful form-control name. */
		name: string;
		/** Application-owned permission identifier. */
		value: string;
	}
}

/**
 * A matrix uses the existing table layout and pins the first column by default.
 * @example
 * <PermissionMatrix.Scroll>
 *     <PermissionMatrix aria-label="Permissions">
 *         <PermissionMatrix.Header><PermissionMatrix.Row><PermissionMatrix.Corner>Capability</PermissionMatrix.Corner><PermissionMatrix.Column id="editor">Editor</PermissionMatrix.Column></PermissionMatrix.Row></PermissionMatrix.Header>
 *         <PermissionMatrix.Body><PermissionMatrix.Row><PermissionMatrix.RowHeader id="edit">Edit</PermissionMatrix.RowHeader><PermissionMatrix.Cell><PermissionMatrix.Check name="granted" value="editor:edit" rowHeaderId="edit" columnHeaderId="editor" /></PermissionMatrix.Cell></PermissionMatrix.Row></PermissionMatrix.Body>
 *     </PermissionMatrix>
 * </PermissionMatrix.Scroll>
 */
export function PermissionMatrix(handle: Handle<PermissionMatrix.Props>) {
	return () => {
		let { pinFirstColumn, ...rest } = handle.props;
		return <Table {...rest} pinFirstColumn={pinFirstColumn ?? true} />;
	};
}

/**
 * A scrollable region keeps wide permission sets within their available space.
 */
PermissionMatrix.Scroll = function PermissionMatrixScroll(
	handle: Handle<PermissionMatrix.ScrollProps>,
) {
	return () => {
		return <Table.Container {...handle.props} />;
	};
};

/**
 * The role headings occupy the native table header.
 */
PermissionMatrix.Header = function PermissionMatrixHeader(
	handle: Handle<PermissionMatrix.HeaderProps>,
) {
	return () => {
		return <Table.Header {...handle.props} />;
	};
};

/**
 * The capabilities occupy the native table body.
 */
PermissionMatrix.Body = function PermissionMatrixBody(handle: Handle<PermissionMatrix.BodyProps>) {
	return () => {
		return <Table.Body {...handle.props} />;
	};
};

/**
 * Cells follow caller-defined role order.
 */
PermissionMatrix.Row = function PermissionMatrixRow(handle: Handle<PermissionMatrix.RowProps>) {
	return () => {
		return <Table.Row {...handle.props} />;
	};
};

/**
 * The heading for the capability axis.
 */
PermissionMatrix.Corner = function PermissionMatrixCorner(
	handle: Handle<PermissionMatrix.CornerProps>,
) {
	return () => {
		return <Table.Column {...handle.props} />;
	};
};

/**
 * A column heading identifies a role and centers its controls.
 */
PermissionMatrix.Column = function PermissionMatrixColumn(
	handle: Handle<PermissionMatrix.ColumnProps>,
) {
	return () => {
		let { align, ...rest } = handle.props;
		return <Table.Column {...rest} scope="col" align={align ?? "center"} />;
	};
};

/**
 * A native row header identifies the capability across role cells.
 */
PermissionMatrix.RowHeader = function PermissionMatrixRowHeader(
	handle: Handle<PermissionMatrix.RowHeaderProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return <Table.Column {...rest} scope="row" mix={[raw({ fontWeight: "600" }), mix]} />;
	};
};

/**
 * A cell centers controls and also accepts read-only content.
 */
PermissionMatrix.Cell = function PermissionMatrixCell(handle: Handle<PermissionMatrix.CellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<Table.Cell
				{...rest}
				mix={[
					raw({
						textAlign: "center",
						"& > label": { display: "flex", inlineSize: "fit-content", marginInline: "auto" },
					}),
					mix,
				]}
			/>
		);
	};
};

/**
 * Each checkbox's accessible name uses both headings; its current state is native.
 */
PermissionMatrix.Check = function PermissionMatrixCheck(
	handle: Handle<PermissionMatrix.CheckProps>,
) {
	return () => {
		let { rowHeaderId, columnHeaderId, ...rest } = handle.props;
		return <Checkbox {...rest} aria-labelledby={`${rowHeaderId} ${columnHeaderId}`} />;
	};
};
