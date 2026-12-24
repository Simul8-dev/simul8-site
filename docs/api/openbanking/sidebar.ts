import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "fdx",
      items: [
        {
          type: "doc",
          id: "api/openbanking/list-accounts",
          label: "`GET /fdx/v6/accounts`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/get-account",
          label: "`GET /fdx/v6/accounts/{id}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/get-payment-networks",
          label: "`GET /fdx/v6/accounts/{id}/payment-networks`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/get-transactions",
          label: "`GET /fdx/v6/accounts/{id}/transactions`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/availability",
          label: "`GET /fdx/v6/availability`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/capability",
          label: "`GET /fdx/v6/capability`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/get-consent",
          label: "`GET /fdx/v6/consents/{id}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/revoke-consent",
          label: "`PUT /fdx/v6/consents/{id}/revocation`",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/openbanking/list-customers",
          label: "`GET /fdx/v6/customers`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openbanking/create-transfer",
          label: "`POST /fdx/v6/transfers`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "health",
      items: [
        {
          type: "doc",
          id: "api/openbanking/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
