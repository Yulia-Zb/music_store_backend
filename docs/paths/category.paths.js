const categoryPaths = {
  "/categories": {
    post: {
      summary: "Create a new category",
      security: [{ BearerAuth: [] }],
      tags: ["Category"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Category",
            },
          },
        },
      },
      responses: {
        201: {
          description: "Category successfully created",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Новая категория успешно создана",
                  },
                  category: {
                    $ref: "#/components/schemas/Category",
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
        500: {
          description: "Internal server error",
        },
      },
    },
    get: {
      summary: "Get all categories",
      tags: ["Category"],
      responses: {
        200: {
          description: "List of all categories",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Category" },
              },
            },
          },
        },
        404: {
          description: "Category list is empty",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/categories/{id}": {
    get: {
      summary: "Get category by ID",
      tags: ["Category"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Category ID",
        },
      ],
      responses: {
        200: {
          description: "Category object successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Category",
              },
            },
          },
        },
        404: {
          description: "Category with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    patch: {
      summary: "Update category information",
      tags: ["Category"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Category ID",
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  description: "Category name",
                  example: "Guitars",
                },
                description: {
                  type: "string",
                  description: "Detailed description of the category",
                  example: "String instruments such as acoustic, electric, and bass guitars",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Category successfully updated",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Категория товара успешно обновлена",
                  },
                  category: {
                    $ref: "#/components/schemas/Category",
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
          description: "Category with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Delete a category",
      tags: ["Category"],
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
          description: "Category successfully deleted",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Категория успешно удалена",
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
          description: "Category with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default categoryPaths;
