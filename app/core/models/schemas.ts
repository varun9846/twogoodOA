import { AuthenticationTypes, Role } from "@prisma/client";
import { describe } from "node:test";
import { z } from "zod";

export const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1, "Enter Password")
});

export type LoginFormType = z.infer<typeof LoginSchema>;

export const UserCreateSchema = z.object({
    id: z.string().min(1).optional(),
    name: z.string().min(1).max(30),
    email: z.string().email(),
    password: z.string().min(6, "Min 6 Digit").max(12, "Max 12 Digit").optional(),
    authenticationType: z.nativeEnum(AuthenticationTypes).optional().default(AuthenticationTypes.credentials),
    role: z.nativeEnum(Role).optional().default(Role.user),
    organization: z.string().min(1, "Organization name is must to identify"),
    vlans: z.array(z.string()).optional().default([]),
    plans: z.array(z.string()).optional().default([]),
    image: z.string().optional()
});

export type UserCreateType = z.infer<typeof UserCreateSchema>;

export const SearchSchema = z.object({
    page: z.number().min(0).optional().default(1),
    pageSize: z.number().min(1).optional().default(10),
    keyword: z.string().min(0).optional().default(""),
    id: z.any().optional(),
    code: z.any().optional(),
    noUserVlan: z.boolean().optional().default(true),
    onlyUserVlans: z.boolean().optional().default(false),
    noPagination: z.boolean().optional().default(false),

    planName: z.string().optional(),

    noUserPlan: z.boolean().optional().default(true),
    onlyUserPlans: z.boolean().optional().default(false),

});

export type SearchSchemaType = z.infer<typeof SearchSchema>;

export const ActiveSessionSearchSchema = z.object({
    userId: z.string().optional(),
    vlan: z.string().optional(),  // Assuming VLAN is a string that can be empty
    client_mac: z.string()
      .optional()
      .refine(val => val === '' || val == null || /^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/.test(val), {
        message: "Invalid MAC address format",
      }),
    client_ip: z.string()
      .optional()
      .refine(val => val === '' || val == null || /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(val), {
        message: "Invalid IP address format",
      }),
  });

export type ActiveSessionSearchSchemaType = z.infer<typeof ActiveSessionSearchSchema>;

export const VlanCreateSchema = z.object({
    id: z.string().min(1).optional(),
    ownerName: z.string().min(1).max(30),
    vlan: z.string().min(1).max(30),
    vlanName: z.string().min(1).max(30),
    description: z.string().min(1).max(30),
    GPSCoordinates: z.string().min(1).max(30),
    city: z.string().min(1).max(30),
    locationType: z.string().min(1).max(30)
});

export type VlanCreateType = z.infer<typeof VlanCreateSchema>;

export const InitilizeAPISchema = z.object({
    pass: z.number()
});

export const PaginationSchema = z.object({
    page: z.number({ invalid_type_error: "Page must be a number" }).min(0, "Page must be 0 or greater").optional().default(1),
    pageSize: z.number({ invalid_type_error: "Page size must be a number" }).min(1, "Page size must be at least 1").optional().default(10),
});

export const SessionSearchSchema = PaginationSchema.extend({
    fromDate: z.string({ required_error: "From date is required" }).min(1, "From date cannot be empty").optional(),
    toDate: z.string({ required_error: "To date is required" }).min(1, "To date cannot be empty").optional(),

    vlan: z.any(),
    source: z.string().optional(),
    os: z.string().optional(),
    macAddress: z.string().optional(),
    ipAddress: z.string().optional(),
    localId: z.string().optional()
});
  
export type SessionSearchType = z.infer<typeof SessionSearchSchema>;

export const ExtendedSessionSearchSchema = SessionSearchSchema.extend({
    userId: z.string({ required_error: "User ID is required", invalid_type_error: "User ID must be a string" }).min(1, "User ID cannot be empty"),
    name: z.string({ required_error: "Name is required", invalid_type_error: "Name must be a string" }).min(1, "Name cannot be empty"),
    description: z.string().optional()
});

export type ExtendedSessionSearchSchemaType = z.infer<typeof ExtendedSessionSearchSchema>;

export const AccountCreateSchema = z.object({
    userid: z.string().min(1).max(30),
    password: z.string().min(1).max(30),
    description: z.string().min(0).optional(),
    sharing_max: z.string().min(1).max(30),
    phone: z.string().min(8).max(8),

    creator: z.string().optional(),
    type: z.string().optional(),
    count: z.string().optional(),
    enabled: z.string().optional(),
    add_transaction: z.string().optional(),
    plan_name: z.string().optional()
});
export type AccountCreateType = z.infer<typeof AccountCreateSchema>;

export const SMSSchema = z.object({
    tar_num: z.string(),
    tar_msg: z.string()
});
export type SMSSchemaType = z.infer<typeof SMSSchema>;

export const AccountPasswordChangeSchema = z.object({
    userid: z.any().optional(),
    code: z.any().optional(),
    password: z.string().min(1).max(30),
    description: z.any().optional(),
    phone: z.any().optional(),
    creator: z.any().optional()
});
export type AccountPasswordChangeType = z.infer<typeof AccountPasswordChangeSchema>;

export const AccountDeleteSchema = z.object({
    userid: z.any().optional()
});
export type AccountDeleteSchemaType = z.infer<typeof AccountDeleteSchema>;

export const ExportSearchSchema = PaginationSchema.extend({
    userId: z.any().optional()
});
export type ExportSearchSchemaType = z.infer<typeof ExportSearchSchema>;