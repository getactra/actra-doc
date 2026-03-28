import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: "category",
      label: "Getting Started",
      items: [
        "getting-started/introduction",
        "getting-started/installation",
        "getting-started/quickstart",
        "getting-started/your-first-policy",
        "getting-started/core-concepts",
        "getting-started/sdk-overview",
      ],
    },
    {
      type: "category",
      label: "Actra DSL",
      items: [
        "dsl/overview",
        "dsl/schema",
        "dsl/policy",
        "dsl/governance",
        "dsl/actor",
        "dsl/action",
        "dsl/snapshot",
      ],
    },      
    {
      type: "category",
      label: "JavaScript SDK",
      items: [
        "javascript-sdk/overview",
        "javascript-sdk/compiler-api",
        "javascript-sdk/policy-api",
        "javascript-sdk/runtime-api",
        "javascript-sdk/actor-resolver",
        "javascript-sdk/snapshot-resolver",
        "javascript-sdk/explain-debug",
        "javascript-sdk/observability-audit",
        "javascript-sdk/testing-policies",
      ],
    },
    {
      type: "category",
      label: "Python SDK",
      items: [
        "python-sdk/overview",
        "python-sdk/compiler-api",
        "python-sdk/policy-api",
        "python-sdk/runtime-api",
        "python-sdk/actor-resolver",
        "python-sdk/snapshot-resolver",
        "python-sdk/explain-debug",
        "python-sdk/observability-audit",
        "python-sdk/testing-policies",
      ],
    },     
    {
      type: "category",
      label: "Examples",
      items: [
        {
          type: "category",
          label: "Core SDK",
          items: [
            "examples/core-sdk/basic-refund",
            "examples/core-sdk/build-action",
            "examples/core-sdk/custom-action-builder",

          ],
        },
      ],
    },
  ]
};

export default sidebars;