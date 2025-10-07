const userPaths = {
  "/users/make/manager/{id}": {
    patch: {
      summary: "Change user role to manager",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "User ID",
        },
      ],
      responses: {
        200: {
          description: "User role successfully updated to manager",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/User",
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
        403: {
          description: "Forbidden: insufficient permissions",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/users": {
    get: {
      summary: "Get all users",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: "List of all users",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/User" },
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
         403: {
          description: "Forbidden: insufficient permissions",
        },
        404: {
          description: "User list is empty",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/users/me": {
    get: {
      summary: "Get current authenticated user's profile",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: "User profile successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/User",
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
        404: {
          description: "User with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/users/{id}": {
    get: {
      summary: "Get user by ID",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "User ID",
        },
      ],
      responses: {
        200: {
          description: "User object successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/User",
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
         403: {
          description: "Forbidden: insufficient permissions",
        },
        404: {
          description: "User with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    patch: {
      summary: "Update user information",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "User ID",
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                firstName: {
                  type: "string",
                  description: "The user's first name.",
                  example: "Alex",
                },
                lastName: {
                  type: "string",
                  description: "The user's last name.",
                  example: "Smith",
                },
                email: {
                  type: "string",
                  description: "The user's unique email address.",
                  example: "alex.smith@mail.kz",
                },
                password: {
                  type: "string",
                  description: "The user's password",
                  example: "Qwerty123!",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "User data successfully updated",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Пользователь успешно обновлен",
                  },
                  user: {
                    $ref: "#/components/schemas/User",
                  },
                },
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
         403: {
          description: "Forbidden: insufficient permissions",
        },
        404: {
          description: "User with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Delete a user",
      tags: ["User"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
        },
      ],
      responses: {
        200: {
          description: "User successfully deleted",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Пользователь успешно удален",
                  },
                },
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
         403: {
          description: "Forbidden: insufficient permissions",
        },
        404: {
          description: "User with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default userPaths;
