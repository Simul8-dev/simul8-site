import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "oidc",
      items: [
        {
          type: "doc",
          id: "api/identity/discovery",
          label: "`GET /.well-known/openid-configuration`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/identity/jwks",
          label: "`GET /jwks`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "saml",
      items: [
        {
          type: "doc",
          id: "api/identity/metadata",
          label: "`GET /saml/metadata`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "health",
      items: [
        {
          type: "doc",
          id: "api/identity/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
