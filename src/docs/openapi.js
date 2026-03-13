const serverUrl = process.env.SERVER_URL || "http://localhost:8000";

export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Backend Developer Internship Assignment API",
    version: "1.0.0",
    description:
      "Submission scope: JWT authentication, role-based access control, and project CRUD with a cookie-backed demo UI.",
  },
  servers: [{ url: serverUrl }],
  tags: [{ name: "Health" }, { name: "Auth" }, { name: "Projects" }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string", example: "Validation failed" },
          errors: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: { type: "string" },
            },
          },
        },
      },
      User: {
        type: "object",
        properties: {
          _id: { type: "string", example: "67d2a0d71a7f8e30a5e15b33" },
          username: { type: "string", example: "adminuser" },
          email: { type: "string", example: "admin@example.com" },
          role: { type: "string", enum: ["admin", "user"], example: "admin" },
          fullname: { type: "string", example: "Admin User", nullable: true },
          avatar: {
            type: "object",
            properties: {
              url: { type: "string", example: "https://placehold.co/200x200" },
              localPath: {
                type: "string",
                example: "https://placehold.co/200x200",
              },
            },
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      Project: {
        type: "object",
        properties: {
          _id: { type: "string", example: "67d2a18d1a7f8e30a5e15b45" },
          name: { type: "string", example: "Internship Assignment" },
          description: {
            type: "string",
            example: "Submission-ready project CRUD entity for the assignment.",
          },
          createdBy: {
            oneOf: [
              { type: "string", example: "67d2a0d71a7f8e30a5e15b33" },
              { $ref: "#/components/schemas/User" },
            ],
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      RegisterRequest: {
        type: "object",
        required: ["email", "username", "password"],
        properties: {
          fullname: { type: "string", example: "Admin User" },
          username: { type: "string", example: "adminuser" },
          email: { type: "string", format: "email", example: "admin@example.com" },
          password: { type: "string", format: "password", example: "Password123" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email", example: "admin@example.com" },
          password: { type: "string", format: "password", example: "Password123" },
        },
      },
      ChangePasswordRequest: {
        type: "object",
        required: ["oldPassword", "newPassword"],
        properties: {
          oldPassword: {
            type: "string",
            format: "password",
            example: "Password123",
          },
          newPassword: {
            type: "string",
            format: "password",
            example: "Password456",
          },
        },
      },
      ProjectRequest: {
        type: "object",
        required: ["name", "description"],
        properties: {
          name: { type: "string", example: "Internship Assignment" },
          description: {
            type: "string",
            example: "Submission-ready project CRUD entity for the assignment.",
          },
        },
      },
      ApiMessageResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: { type: "object", additionalProperties: true },
          message: { type: "string", example: "Operation successful" },
          success: { type: "boolean", example: true },
        },
      },
      UserResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: {
            type: "object",
            properties: {
              user: { $ref: "#/components/schemas/User" },
              accessToken: { type: "string", example: "jwt-access-token" },
              refreshToken: { type: "string", example: "jwt-refresh-token" },
            },
          },
          message: { type: "string", example: "User logged in successfully" },
          success: { type: "boolean", example: true },
        },
      },
      CurrentUserResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: { $ref: "#/components/schemas/User" },
          message: { type: "string", example: "Current user fetched successfully" },
          success: { type: "boolean", example: true },
        },
      },
      ProjectsResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: {
            type: "array",
            items: { $ref: "#/components/schemas/Project" },
          },
          message: { type: "string", example: "Successfully fetched projects" },
          success: { type: "boolean", example: true },
        },
      },
      ProjectResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: { $ref: "#/components/schemas/Project" },
          message: { type: "string", example: "Successfully fetched the project" },
          success: { type: "boolean", example: true },
        },
      },
      UpdatedProjectResponse: {
        type: "object",
        properties: {
          statusCode: { type: "integer", example: 200 },
          data: {
            type: "object",
            properties: {
              project: { $ref: "#/components/schemas/Project" },
            },
          },
          message: { type: "string", example: "Successfully updated the project" },
          success: { type: "boolean", example: true },
        },
      },
    },
  },
  paths: {
    "/api/v1/healthcheck": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        responses: {
          200: {
            description: "Service status",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    statusCode: { type: "integer", example: 200 },
                    data: {
                      type: "object",
                      properties: {
                        message: {
                          type: "string",
                          example: "server is still running",
                        },
                      },
                    },
                    message: { type: "string", example: "Success" },
                    success: { type: "boolean", example: true },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "User registered",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UserResponse" },
              },
            },
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          409: {
            description: "Duplicate user",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Login successful",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UserResponse" },
              },
            },
          },
          400: {
            description: "Invalid credentials",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Logout user",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Logout successful",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ApiMessageResponse" },
              },
            },
          },
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/current-user": {
      get: {
        tags: ["Auth"],
        summary: "Get current user",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Current user details",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CurrentUserResponse" },
              },
            },
          },
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/change-password": {
      post: {
        tags: ["Auth"],
        summary: "Change password",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ChangePasswordRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Password updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ApiMessageResponse" },
              },
            },
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/auth/refresh-token": {
      post: {
        tags: ["Auth"],
        summary: "Refresh access token",
        responses: {
          200: {
            description: "Token refreshed",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UserResponse" },
              },
            },
          },
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/projects": {
      get: {
        tags: ["Projects"],
        summary: "List projects",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Project list",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProjectsResponse" },
              },
            },
          },
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      post: {
        tags: ["Projects"],
        summary: "Create project",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProjectRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Project created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProjectResponse" },
              },
            },
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          403: {
            description: "Admin role required",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/projects/{projectId}": {
      get: {
        tags: ["Projects"],
        summary: "Get project by id",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: {
            description: "Project details",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProjectResponse" },
              },
            },
          },
          400: {
            description: "Invalid project id",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          404: {
            description: "Project not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      put: {
        tags: ["Projects"],
        summary: "Update project",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProjectRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Project updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UpdatedProjectResponse" },
              },
            },
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          403: {
            description: "Admin role required",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Projects"],
        summary: "Delete project",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: {
            description: "Project deleted",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ApiMessageResponse" },
              },
            },
          },
          403: {
            description: "Admin role required",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          404: {
            description: "Project not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
  },
};
