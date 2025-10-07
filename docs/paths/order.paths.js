const orderPaths = {
  "/orders": {
    post: {
      summary: "Create a new order",
      tags: ["Order"],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Order",
            },
          },
        },
      },
      responses: {
        201: {
          description: "New order successfully created",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Новый заказ успешно создан",
                  },
                  order: {
                    $ref: "#/components/schemas/Order",
                  },
                },
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    get: {
      summary: "Get all orders",
      tags: ["Order"],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: "List of all orders",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Order" },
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
          description: "Order list is empty",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/orders/my": {
    get: {
      summary: "Get all orders for the current user",
      tags: ["Order"],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: "Successfully retrieved the list of orders for the current user",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Order" },
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
        404: {
          description: "Orders not found for the current user",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/orders/{id}": {
    get: {
      summary: "Get order by ID",
      tags: ["Order"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Order ID",
        },
      ],
      responses: {
        200: {
          description: "Order object successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Order",
              },
            },
          },
        },
        401: {
          description: "Unauthorized: authentication token is missing or invalid",
        },
        404: {
          description: "Order with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    patch: {
      summary: "Update order information",
      tags: ["Order"],
      security: [{ BearerAuth: [] }],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "Order ID",
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                user: {
                  type: "string",
                  description: "Order ID in ObjectId format",
                },
                products: {
                  type: "array",
                  description: "List of products included in the order",
                  items: {
                    type: "object",
                    properties: {
                      product: {
                        type: "string",
                        description: "Product ID",
                      },
                      quantity: {
                        type: "number",
                        description: "Quantity of the product in the order",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Order successfully updated",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Заказ успешно обновлён",
                  },
                  order: {
                    $ref: "#/components/schemas/Order",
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
          description: "Order with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Delete an order",
      tags: ["Order"],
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
          description: "Order successfully deleted",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Заказ успешно удален",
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
          description: "Order with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default orderPaths;
