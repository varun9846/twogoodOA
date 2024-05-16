
import { DataGrid, gridClasses, GridToolbar } from '@mui/x-data-grid';
import {DataGridProps} from '@mui/x-data-grid/models/props/DataGridProps';
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { Paper, Box, styled } from "@mui/material";
import NoRowsOverlay from "./NoRowsOverlay";

export enum DensityType {
    standard,
    compact,
    comfortable
}

interface propsTypes extends Omit<DataGridProps, 'columns'> {
    elevation?: number;
    columns: GridColDef[]
}

export default (props: propsTypes) => {
    return (        
        <Paper elevation={props.elevation || 0}>
            <DataGrid
                autoHeight
                slots={{ 
                    noRowsOverlay: NoRowsOverlay,
                    toolbar: GridToolbar
                }}
                rows={props.rows}
                columns={props.columns} 
                autosizeOptions={{ includeOutliers: true }}
                getRowHeight={() => 'auto'}
                sx={{
                    [`& .${gridClasses.cell}`]: {
                        py: 0.5,
                    },
                    '--DataGrid-overlayHeight': '300px' 
                }}
                density={"compact"}
            />
        </Paper>
    )
}