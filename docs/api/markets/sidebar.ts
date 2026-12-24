import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "feed",
      items: [
        {
          type: "doc",
          id: "api/markets/itches",
          label: "`POST /v1/feed/itches`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/markets/script",
          label: "`POST /v1/feed/script`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "fix",
      items: [
        {
          type: "doc",
          id: "api/markets/answer-messages",
          label: "`POST /v1/fix/answer`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/markets/parse-frame",
          label: "`POST /v1/fix/parse`",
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
          id: "api/markets/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "ouch",
      items: [
        {
          type: "doc",
          id: "api/markets/answer-packet",
          label: "`POST /v1/ouch/answer`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
