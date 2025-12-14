# Playwright CDK Setup

A complete solution for running Playwright tests on AWS Fargate using AWS CDK.

## 🚀 Features

- **Docker-based Playwright tests** - Run tests in isolated containers
- **AWS Fargate deployment** - Serverless container execution
- **CDK infrastructure** - Infrastructure as Code with AWS CDK
- **GitHub Actions CI/CD** - Automated testing pipeline
- **Clean project structure** - Only source files, no compiled outputs

## 📋 Prerequisites

- Node.js 18+
- AWS CLI configured
- Docker
- AWS CDK CLI

## 🏗️ Infrastructure

This project deploys:
- ECR repository for Docker images
- VPC with public/private subnets
- ECS cluster and Fargate task definition
- Security groups and IAM roles
- CloudWatch logging

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone https://github.com/vishnubbalan/PlaywrightCDKSetup.git
cd PlaywrightCDKSetup
npm install
```

### 2. Build TypeScript
```bash
npm run build
```

### 3. Build Docker Image
```bash
docker build -t playwright-tests .
```

### 4. Deploy Infrastructure
```bash
cdk bootstrap  # First time only
cdk deploy
```

### 5. Push Image to ECR
```bash
# Get repository URI from CDK outputs
aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com

docker tag playwright-tests <repository-uri>:latest
docker push <repository-uri>:latest
```

### 6. Run Tests on Fargate
```bash
aws ecs run-task \
  --cluster <cluster-name> \
  --task-definition <task-definition-arn> \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[<subnet-ids>],securityGroups=[<security-group-id>],assignPublicIp=ENABLED}" \
  --region <region>
```

## 📁 Project Structure

```
├── bin/                    # CDK app entry point
├── lib/                    # CDK stack definitions
├── tests/                  # Playwright test files
├── .github/workflows/      # GitHub Actions CI/CD
├── Dockerfile             # Container definition
├── package.json           # Dependencies
├── playwright.config.ts   # Playwright configuration
└── tsconfig.json          # TypeScript configuration
```

## 🧪 Local Testing

Run tests locally:
```bash
npx playwright test
```

Run with UI:
```bash
npx playwright test --ui
```

## 🔧 Configuration

### Playwright Config
- Located in `playwright.config.ts`
- Configured for headless execution
- Supports Chromium browser
- HTML test reports

### CDK Stack
- Located in `lib/playwright-fargate-stack.ts`
- Deploys complete Fargate infrastructure
- Outputs repository URI, subnet IDs, and security group ID

## 📊 Monitoring

- **Logs**: Available in CloudWatch Logs (`/aws/ecs/playwright`)
- **Metrics**: ECS task metrics in CloudWatch
- **Reports**: Playwright HTML reports (local only)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests locally
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [Playwright](https://playwright.dev/) - End-to-end testing framework
- [AWS CDK](https://aws.amazon.com/cdk/) - Infrastructure as Code
- [AWS Fargate](https://aws.amazon.com/fargate/) - Serverless containers</content>
<parameter name="filePath">d:\TypeScript\PlaywrightDocker\README.md