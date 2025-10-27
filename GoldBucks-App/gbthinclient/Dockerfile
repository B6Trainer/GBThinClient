# Use Node.js v20.15.0 as base image for building
FROM node:20.15.0-alpine AS build

# Check Node.js version
RUN node --version

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
#COPY package.json package-lock.json ./
COPY package.json .
COPY package-lock.json .

# Install dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Build the React application
RUN npm run build

# Install Express
RUN npm install express

# Inspect build output
RUN ls -la /app/dist

# Use a smaller base image for the final image
FROM node:20.15.0-alpine

# Check Node.js version
RUN node --version

# Set the working directory in the container
WORKDIR /app

# Copy only the build output and dependencies from the build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package.json .
COPY package-lock.json .

# Copy the server script
COPY server-dev.js .
COPY server-uat.js .
COPY server-prd.js .

# Expose port 4173 to the outside world
EXPOSE 4173

# Command to run the server
CMD ["node", "server-dev.js"]

#Version 3 test commit from VSC