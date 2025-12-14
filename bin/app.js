#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("source-map-support/register");
const cdk = require("aws-cdk-lib");
const playwright_fargate_stack_1 = require("../lib/playwright-fargate-stack");
const app = new cdk.App();
new playwright_fargate_stack_1.PlaywrightFargateStack(app, 'PlaywrightFargateStack', {
    env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
//# sourceMappingURL=app.js.map