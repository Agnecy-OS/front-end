import { AppEnvironment } from "../app/core/tokens/enviroment/environment.token";

export const environment: AppEnvironment = {
  production: true,
  apiUrl: "https://agency-os-api.eyadsharkawy.tech/api/v1",
  wsUrl: "https://agency-os-api.eyadsharkawy.tech/ws-timer",
  keycloak: {
    url: "https://keycloak.eyadsharkawy.tech",
    realm: "agency-os-realm",
    clientId: "agency-os-frontend",
  },
};
