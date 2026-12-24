import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "rails",
      items: [
        {
          type: "doc",
          id: "api/payments/fedwire-transfer",
          label: "`POST /v1/fedwire/transfer`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/payments/sepa-credit-transfer",
          label: "`POST /v1/sepa/credit-transfer`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/payments/sepa-instant",
          label: "`POST /v1/sepa/instant`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/payments/swift-agi",
          label: "`POST /v1/swift/agi`",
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
          id: "api/payments/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
