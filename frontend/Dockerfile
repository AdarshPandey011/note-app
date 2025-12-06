FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app with API URL
ARG VITE_API_URL=http://localhost:5000/api
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]

