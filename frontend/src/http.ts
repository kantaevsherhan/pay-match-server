import AxiosInstance from "axios";

import { SERVER_HOST } from "./constants/api";

const http = AxiosInstance.create({
  baseURL: `${SERVER_HOST}/api`,
});

export default http;
