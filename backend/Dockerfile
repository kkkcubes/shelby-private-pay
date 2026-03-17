# Use a specific version for reproducibility
FROM node:20-slim

# Install Gramine and dependencies (required for the enclave)
RUN apt-get update && apt-get install -y gramine

# Set the working directory
WORKDIR /app

# Copy only package files first to leverage Docker cache
COPY package*.json ./
RUN npm install --production

# Copy the rest of your high-quality code
COPY . .

# Secure the environment: Run as a non-root user inside the container
USER node

# The entrypoint will be handled by Gramine in production
CMD ["node", "app.js"]