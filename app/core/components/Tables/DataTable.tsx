
import { DataGrid, GridCallbackDetails, gridClasses, GridPaginationModel, GridRowsProp, GridToolbar } from '@mui/x-data-grid';
import {DataGridProps} from '@mui/x-data-grid/models/props/DataGridProps';
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { GridFeatureMode } from '@mui/x-data-grid/models/gridFeatureMode';
import { Paper } from "@mui/material";
import NoRowsOverlay from "./NoRowsOverlay";

export enum DensityType {
    standard,
    compact,
    comfortable
}

interface propsTypes extends Omit<DataGridProps, 'columns'> {
    elevation?: number;
    columns?: GridColDef[],
    data?: GridRowsProp[],

    isPagination?: boolean,
    total?: number,
    isLoading?: boolean,
    page?: number,
    pageSize?: number,
    onChange?: (model: GridPaginationModel, details: GridCallbackDetails) => void
}

export default (props: propsTypes = { isPagination: false, isLoading: false, page: 0, pageSize: 10, slots: {} }) => {

    const {
        isPagination,
        total,
        isLoading,
        page, pageSize,
        onChange, onPaginationModelChange,
        elevation,
        rows, data,
        columns,
        slots,

        ...otherProps
    } = props;

    // Define pagination-related props conditionally
    const paginationProps = (isPagination &&
        {
            rowCount: total || 0,
            paginationModel: { page: (page || 0), pageSize: (pageSize || 10) },
            onPaginationModelChange: (onChange || onPaginationModelChange),
            pageSizeOptions: [10, 20, 30, 50, 70, 100],
            paginationMode: 'server' as GridFeatureMode
        })
        || {};

    return (        
        <Paper elevation={elevation || 0}>
            <DataGrid
                autoHeight
                slots={{ 
                    noRowsOverlay: NoRowsOverlay,
                    toolbar: GridToolbar,
                    ...slots
                }}
                rows={(rows || data)}
                columns={columns} 
                autosizeOptions={{ includeOutliers: true }}
                getRowHeight={() => 'auto'}
                sx={{
                    [`& .${gridClasses.cell}`]: {
                        py: 0.5,
                    },
                    '--DataGrid-overlayHeight': '300px' 
                }}
                density={"compact"}
                loading={isLoading || false}

                {...paginationProps}
                {...otherProps}

            />
        </Paper>
    )
}