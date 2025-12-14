#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { PlaywrightFargateStack } from '../lib/playwright-fargate-stack';

const app = new cdk.App();
new PlaywrightFargateStack(app, 'PlaywrightFargateStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});