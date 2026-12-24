import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "collateral",
      items: [
        {
          type: "doc",
          id: "api/data/instruments",
          label: "`GET /v1/collateral/instruments`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/data/reading",
          label: "`POST /v1/collateral/reading`",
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
          id: "api/data/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "mdoc",
      items: [
        {
          type: "doc",
          id: "api/data/request-description",
          label: "`GET /v1/mdoc/request`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/data/verify",
          label: "`POST /v1/mdoc/verify`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "watchlist",
      items: [
        {
          type: "doc",
          id: "api/data/screen",
          label: "`GET /v1/watchlist/screen/{subject}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/data/snapshot",
          label: "`GET /v1/watchlist/snapshot`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/data/update",
          label: "`POST /v1/watchlist/update`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
