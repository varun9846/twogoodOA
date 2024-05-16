import { User } from '@prisma/client';
import { GridRowsProp } from "@mui/x-data-grid/models/gridRows";

export default interface UserModel extends User, GridRowsProp {
    
}