import { Response } from "./VSGResponse";

export default interface GetAllResponse extends Response {
    count: number;
    headers: string[];
    records: Record<string, string>[];
}