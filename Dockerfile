# Dockerfile for Next.js project

# 1. Base Stage: Install dependencies
FROM node:20-slim AS base
WORKDIR /app

# Copy package.json and package-lock.json
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# 2. Build Stage: Build the application
FROM node:20-slim AS build
WORKDIR /app

# Copy dependencies from base stage
COPY --from=base /app/node_modules ./node_modules
COPY . .

# Build the Next.js application
RUN npm run build

# 3. Runner Stage: Create the final image
FROM node:20-slim AS runner
WORKDIR /app

# Set environment variables
ENV NODE_ENV=production

# Copy the built application from the build stage
COPY --from=build /app/public ./public
COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
