
# Enterprise Cloud Service Catalog

## Project Overview

This project is an Enterprise Cloud Service Catalog developed using Node.js and Express. It provides a customized landing page and two JSON API endpoints for cloud services and system status.

## Local Port vs Production Port

During local development, the application uses port 8080 by default, allowing developers to access it through localhost:8080. This fixed fallback port makes testing and debugging straightforward. In production, Vercel provides an environment-specific port through the PORT environment variable. The application reads this assigned value dynamically using process.env.PORT, ensuring compatibility with the deployment environment without requiring manual port changes.

## Developer

- Name: Bopisha B Krishna
- Roll Number: 2648017



# Cloud Service Catalog

This project is an Enterprise Cloud Service Catalog developed using Node.js and Express. It provides a web interface and two JSON API endpoints for cloud services and application status.

## Port Configuration

During local development, the application uses port 8080 as its default because the code sets `process.env.PORT || 8080`. When no PORT environment variable exists, Express listens on port 8080, and users can access the application through localhost:8080. In production, Vercel provides the runtime port configuration. The same code reads the assigned PORT value instead of forcing port 8080. This allows the application to work in both environments without manually changing the source code. Therefore, 8080 is the local fallback, while production uses the platform-provided configuration.
