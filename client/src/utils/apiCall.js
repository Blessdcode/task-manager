import {axiosInstance} from "../lib/axios";
import ServerApi from "../api/serverApi";

const apiCall = async (endpointKey, data = null, params = {}) => {
  const endpoint = ServerApi[endpointKey];
  if (!endpoint) {
    throw new Error(`Endpoint "${endpointKey}" not defined in ServerApi`);
  }

  try {
    const response = await axiosInstance.request({
      url: endpoint.url,
      method: endpoint.method,
      data,
      params,
    });
    return response.data;
  } catch (error) {
    console.error("API call failed:", error.response || error.message);
    throw error.response?.data || error.message;
  }
};

export default apiCall;
