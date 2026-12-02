
# Enterprise Cloud Service Catalog

## Project Overview

This project is an Enterprise Cloud Service Catalog developed using Node.js and Express. It provides a customized landing page and two JSON API endpoints for cloud services and system status.

## Local Port vs Production Port

Locally, the application uses port 8080 as its fallback when no PORT environment variable is defined. This allows the developer to start the Express server and access it at http://localhost:8080 during testing. The code uses process.env.PORT || 8080, so port 8080 is selected only when PORT is unavailable. In production, Vercel provides the port configuration required by its runtime. The application reads the available PORT value instead of assuming that port 8080 is available. This lets the same server code run in both environments without manually changing the port. Local development has a predictable default, while production follows platform configuration.

## Developer

- Name: Bopisha B Krishna
- Roll Number: 2648017
