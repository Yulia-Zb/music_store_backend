const productPaths = {
  "/products": {
    post: {
      summary: "Create a new product",
      tags: ["Product"],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Product",
            },
          },
        },
      },
      responses: {
        201: {
          description: "New product successfully created",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Новый продукт успешно создан",
                  },
                  product: {
                    $ref: "#/components/schemas/Product",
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
      summary: "Get all products",
      tags: ["Product"],
      responses: {
        200: {
          description: "List of all products",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Product" },
              },
            },
          },
        },
        404: {
          description: "Product list is empty",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
  "/products/{id}": {
    get: {
      summary: "Get product by ID",
      tags: ["Product"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Product ID",
        },
      ],
      responses: {
        200: {
          description: "Product object successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Product",
              },
            },
          },
        },
        404: {
          description: "Product with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    patch: {
      summary: "Update product information",
      tags: ["Product"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Product ID",
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                title: {
                  type: "string",
                  description: "Product name",
                  example: "Bass Guitar",
                },
                price: {
                  type: "number",
                  description: "Product price in KZT",
                  example: 150000,
                },
                brand: {
                  type: "string",
                  description: "Product brand",
                  example: "Stagg",
                },
                description: {
                  type: "string",
                  description: "Detailed description of the product",
                  example: "A high-quality 4-string bass guitar with a glossy black finish.",
                },
                file: {
                  type: "string",
                  description: "File ID in ObjectId format",
                },
                category: {
                  type: "string",
                  description: "Category ID in ObjectId format",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Product successfully updated",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Товар успешно обновлен",
                  },
                  product: {
                    $ref: "#/components/schemas/Product",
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
          description: "Product with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Delete a product",
      tags: ["Product"],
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
          description: "Product successfully deleted",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Товар успешно удален",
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
          description: "Product with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default productPaths;
