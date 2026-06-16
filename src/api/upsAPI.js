import axios from "axios";
import { setupCache } from "axios-cache-adapter";

export const cache = setupCache({
  maxAge: 60000,
});

const upsAPI = axios.create({
  baseURL: `https://secure.shippingapis.com`,
  adapter: cache.adapter,
});

export default upsAPI;
