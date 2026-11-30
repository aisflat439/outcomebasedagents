import { App } from "aws-cdk-lib";
import { MarketingStack } from "../lib/marketing-stack.ts";

const app = new App();

new MarketingStack(app, "Marketing", {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: "us-east-1" },
});
