"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightFargateStack = void 0;
const cdk = require("aws-cdk-lib");
const ecs = require("aws-cdk-lib/aws-ecs");
const ec2 = require("aws-cdk-lib/aws-ec2");
const ecr = require("aws-cdk-lib/aws-ecr");
const iam = require("aws-cdk-lib/aws-iam");
class PlaywrightFargateStack extends cdk.Stack {
    constructor(scope, id, props) {
        super(scope, id, props);
        // Create ECR repository for the Docker image
        const repository = new ecr.Repository(this, 'PlaywrightRepo', {
            repositoryName: 'playwright-docker',
        });
        // Create VPC
        const vpc = new ec2.Vpc(this, 'Vpc', { maxAzs: 2 });
        // Create security group
        const securityGroup = new ec2.SecurityGroup(this, 'SecurityGroup', {
            vpc,
            description: 'Security group for Playwright Fargate tasks',
            allowAllOutbound: true,
        });
        // Create ECS cluster
        const cluster = new ecs.Cluster(this, 'Cluster', {
            vpc,
        });
        // Task execution role
        const executionRole = new iam.Role(this, 'TaskExecutionRole', {
            assumedBy: new iam.ServicePrincipal('ecs-tasks.amazonaws.com'),
            managedPolicies: [
                iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AmazonECSTaskExecutionRolePolicy'),
            ],
        });
        // Task definition
        const taskDefinition = new ecs.FargateTaskDefinition(this, 'TaskDef', {
            memoryLimitMiB: 2048,
            cpu: 1024,
            executionRole,
        });
        // Add container
        const container = taskDefinition.addContainer('PlaywrightContainer', {
            image: ecs.ContainerImage.fromEcrRepository(repository, 'latest'),
            logging: ecs.LogDriver.awsLogs({ streamPrefix: 'playwright' }),
        });
        // Grant permissions to write logs
        executionRole.addToPolicy(new iam.PolicyStatement({
            actions: ['logs:CreateLogGroup', 'logs:CreateLogStream', 'logs:PutLogEvents'],
            resources: ['*'],
        }));
        // Output the repository URI
        new cdk.CfnOutput(this, 'RepositoryUri', {
            value: repository.repositoryUri,
            description: 'ECR Repository URI for Playwright image',
        });
        // Output subnet IDs
        new cdk.CfnOutput(this, 'SubnetIds', {
            value: vpc.publicSubnets.map(s => s.subnetId).join(','),
            description: 'Public Subnet IDs for Fargate tasks',
        });
        // Output security group ID
        new cdk.CfnOutput(this, 'SecurityGroupId', {
            value: securityGroup.securityGroupId,
            description: 'Security Group ID for Fargate tasks',
        });
    }
}
exports.PlaywrightFargateStack = PlaywrightFargateStack;
//# sourceMappingURL=playwright-fargate-stack.js.map