# Official Playwright image (includes browsers)
FROM mcr.microsoft.com/playwright:v1.57.0-jammy

# Set working directory
WORKDIR /app

# Copy dependency files first (for better cachingwd )
COPY package.json yarn.lock ./

# Install dependencies using Yarn
RUN corepack enable && yarn install --frozen-lockfile

# Copy the rest of the project
COPY . .

# Run Playwright tests
CMD ["yarn", "playwright", "test"]
