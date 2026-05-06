import request from "@/lib/request";

export const cargoService = {
  getList: (params) => {
    return request.get("/dispatchers/cargo/all", {
      params: {
        page: 1,
        limit: 20,
        sort: "created_at:desc",
        status: "SEARCHING_ALL",
        ...params,
      },
    });
  },
};
