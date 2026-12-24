import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "cards",
      items: [
        {
          type: "doc",
          id: "api/cards/debit-authorise",
          label: "`POST /v1/debit/authorise`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cards/iso-20022-authorise",
          label: "`POST /v1/iso20022/authorise`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cards/iso-8583-authorise",
          label: "`POST /v1/iso8583/authorise`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cards/scheme-acknowledge",
          label: "`POST /v1/scheme/acknowledge`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cards/wallet-token-issue",
          label: "`POST /v1/wallet-token/issue`",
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
          id: "api/cards/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
