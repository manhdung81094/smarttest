import { IApi } from "./IApi";
import { IMenuViewModel } from "./IMenuViewModel";

export interface IProfileRespone {
    id: number;
    username: string;
    full_name: string;
    avatar?: string;
    menus: IMenuViewModel[];
    apis: IApi[];
}