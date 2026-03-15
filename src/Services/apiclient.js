// import api from "./api";

// class ApiClient {
//   // Generic GET
//   async get(url, queryParams = {}, config = {}) {
//     try {
//       const response = await api.get(url, { params: queryParams, ...config });
//       if (!this.isValidResponse(response)) throw response;
//       return this.formatResponse(response);
//     } catch (error) {
//       this.handleError(error);
//       throw error;
//     }
//   }

//   // Generic POST
//   async post(url, data = {}, config = {}) {
//     try {
//       const response = await api.post(url, data, config);
//       if (!this.isValidResponse(response)) throw response;
//       return this.formatResponse(response);
//     } catch (error) {
//       this.handleError(error);
//       throw error;
//     }
//   }

//   // Generic PUT
//   async put(url, data = {}, config = {}) {
//     try {
//       const response = await api.put(url, data, config);
//       if (!this.isValidResponse(response)) throw response;
//       return this.formatResponse(response);
//     } catch (error) {
//       this.handleError(error);
//       throw error;
//     }
//   }

//   // Generic DELETE
//   async delete(url, params = {}, config = {}) {
//     try {
//       const response = await api.delete(url, { params, ...config });
//       if (!this.isValidResponse(response)) throw response;
//       return this.formatResponse(response);
//     } catch (error) {
//       this.handleError(error);
//       throw error;
//     }
//   }

//   // Centralized response validation
//   isValidResponse(response) {
//     return response && (response.status === 200 || response.status === 201);
//   }

//   // Centralized error handling
//   handleError(error) {
//     if (error.response) {
//       console.error("API error:", error.response.status, error.response.data);
//     } else {
//       console.error("API error:", error.message);
//     }
//   }

//   // Helper: wrap response with data + helper method
//   formatResponse(response) {
//     return {
//       data: response.data,
//       status: response.status,
//       isValidResponse: () => this.isValidResponse(response),
//     };
//   }
// }

// // Export singleton
// export default new ApiClient();

import api from "./api";

class ApiClient {
  // Generic GET
  async get(url, queryParams = {}, config = {}) {
    return this.request("get", url, { params: queryParams, ...config });
  }

  // Generic POST
  async post(url, data = {}, config = {}) {
    return this.request("post", url, { data, ...config });
  }

  // Generic PUT
  async put(url, data = {}, config = {}) {
    return this.request("put", url, { data, ...config });
  }

  // Generic DELETE
  async delete(url, params = {}, config = {}) {
    return this.request("delete", url, { params, ...config });
  }

  // Unified request handler
  async request(method, url, options = {}) {
    try {
      const response = await api({ method, url, ...options });

      if (!this.isValidResponse(response)) throw response;

      if (options.responseType === "blob") {
      return response;
    }

      return this.formatResponse(response);
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Validate response status
  isValidResponse(response) {
    return response && (response.status === 200 || response.status === 201);
  }

  // Format response with helper
  formatResponse(response) {
    return {
      data: response.data,
      status: response.status,
      isValidResponse: () => this.isValidResponse(response),
    };
  }

  // Centralized error handling
  handleError(error) {
    if (error.response) {
      console.error("API error:", error.response.status, error.response.data);
    } else {
      console.error("API error:", error.message);
    }
  }
}

export default new ApiClient();

