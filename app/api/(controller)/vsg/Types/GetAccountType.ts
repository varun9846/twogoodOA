import { Response } from "./VSGResponse";

export default interface GetAccount extends Response {
    code: string; // Example: "4667572"
    userid: string; // Example: "4667572"
    sharing_index: string; // Example: "1"
    client_mac: string | null; // Example: null if empty
    description: string; // Example: "96895800693 -- MOH Staff"
    password: string;
    phone: string;
    enabled: string; // Example: "yes"
    valid_from: string; // Example: "Sat, 09 Dec 2023 15:36:00 +0400"
    valid_until: string; // Example: "Thu, 01 Jan 1970 04:00:00 +0400"
    login_limit: string; // Example: "off"
    login_max: string; // Example: "0"
    login_count: string; // Example: "164"
    sharing_max: string; // Example: "1"
    plan_display_name: string; // Example: "MOH_Unlimited"
    dyn_vlan: string | null; // Example: null if empty
    duration_balance: string; // Example: "0"
    create_time: string; // Example: "Sun, 02 Jun 2024 14:03:43 +0500"
    update_time: string; // Example: "Wed, 30 Nov -001 00:00:00 +0319"
    billing_id: string | null; // Example: null if empty
    creator: string; // Example: "salman"
    accounting: string; // Example: "unlimited"
    account_type: string; // Example: "local"
    plan_name: string; // Example: "MOH_Unlimited"
    plan: string; // Example: "MOH_Unlimited"
    vlanId: any
  }
  