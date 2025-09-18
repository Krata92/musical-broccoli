FROM mcr.microsoft.com/playwright:v1.55.0-noble AS playwright

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Create test alias
RUN echo 'alias test="if [[ ! -d node_modules ]]; then npm install --ignore-scripts; fi && npx playwright test --project=API"' >> ~/.bashrc

# Disable update notifier
RUN npm config set update-notifier false

FROM playwright

COPY . /app
