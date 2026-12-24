import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "clock",
      link: {
        type: "doc",
        id: "api/control/simul-8-control",
      },
      items: [
        {
          type: "doc",
          id: "api/control/get-clock",
          label: "`GET /v1/clock`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/control/advance-clock",
          label: "`POST /v1/clock/advance`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "scenarios",
      link: {
        type: "doc",
        id: "api/control/simul-8-control",
      },
      items: [
        {
          type: "doc",
          id: "api/control/list-scenarios",
          label: "`GET /v1/scenarios`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/control/create-scenario",
          label: "`POST /v1/scenarios`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "seeds",
      link: {
        type: "doc",
        id: "api/control/simul-8-control",
      },
      items: [
        {
          type: "doc",
          id: "api/control/list-seeds",
          label: "`GET /v1/seeds`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/control/create-seed",
          label: "`POST /v1/seeds`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "simulators",
      link: {
        type: "doc",
        id: "api/control/simul-8-control",
      },
      items: [
        {
          type: "doc",
          id: "api/control/list-provider-configs",
          label: "`GET /v1/provider-configs`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/control/configure-provider",
          label: "`POST /v1/provider-configs`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/control/register-simulator",
          label: "`POST /v1/simulators`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/control/simul-8-control",
      },
      items: [
        {
          type: "doc",
          id: "api/control/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
