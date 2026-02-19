import request from "./request";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

/**
 * Fetches VLANs from CMS that are not present in backup DB
 */
export const vlanSessionQueryAll = async (reqData) => {
  const res = await request({
    url: "/api/vlanSession/queryAll",
    method: "post",
    data: {
      ...reqData,
      data: null
    }
  });

  if (res && res.data) {
    return res.data;
  }
  return null;
};

/**
 * Syncs VLANs from CMS to backup database
 * 
 * @param {Object} reqData - Request data with optional keyword filter
 * @param {string} reqData.keyword - Optional keyword to filter VLANs before sync
 * @returns {Promise<Object|null>} Sync result with success status, synced count, failed count, and errors
 */
export const syncVlanSession = async (reqData = {}) => {
  const res = await request({
    url: "/api/vlanSession/upsert",
    method: "post",
    data: {
      ...reqData,
      data: null
    }
  });

  if (res && res.data) {
    const { success, synced, failed, message } = res.data;
    
    if (success) {
      ShowToast(
        "success",
        message || `Successfully synced ${synced} VLAN(s) to backup database`
      );
    } else {
      ShowToast(
        "error",
        message || `Sync failed. ${failed} VLAN(s) failed to sync.`
      );
    }
    
    return res.data;
  }
  
  ShowToast("error", "Sync operation failed. Please try again.");
  return null;
};

