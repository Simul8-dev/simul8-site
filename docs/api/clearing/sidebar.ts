import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "ccp",
      items: [
        {
          type: "doc",
          id: "api/clearing/render-cds",
          label: "`POST /v1/ccp/cds`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/clearing/novate",
          label: "`POST /v1/ccp/novate`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "custody",
      items: [
        {
          type: "doc",
          id: "api/clearing/balances",
          label: "`GET /v1/custody/balances`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/clearing/move-asset",
          label: "`POST /v1/custody/move`",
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
          id: "api/clearing/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "regulatory",
      items: [
        {
          type: "doc",
          id: "api/clearing/jurisdictions",
          label: "`GET /v1/regulatory/jurisdictions`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/clearing/report",
          label: "`POST /v1/regulatory/report`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
