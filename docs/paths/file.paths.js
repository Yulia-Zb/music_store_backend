const filePaths = {
  "/files": {
    post: {
      summary: "Upload a new file",
      tags: ["File"],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              properties: {
                image: {
                  type: "string",
                  format: "binary",
                  description: "The image file to upload.",
                },
              },
              required: ["image"],
            },
          },
        },
      },
      responses: {
        201: {
          description: "New file successfully uploaded",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Файл успешно загружен",
                  },
                  file: {
                    $ref: "#/components/schemas/File",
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
      summary: "Get all files",
      tags: ["File"],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: "List of all files",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/File" },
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
          description: "File list is empty",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/files/{id}": {
    get: {
      summary: "Get file by ID",
      tags: ["File"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: {
            type: "string",
          },
          description: "File ID",
        },
      ],
      responses: {
        200: {
          description: "File object successfully returned",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/File",
              },
            },
          },
        },
        404: {
          description: "File with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    patch: {
      summary: "Update file",
      tags: ["File"],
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
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              properties: {
                image: {
                  type: "string",
                  format: "binary",
                  description: "The new image file for replacement.",
                },
              },
              required: ["image"],
            },
          },
        },
      },
      responses: {
        200: {
          description: "File successfully updated",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Файл успешно обновлён",
                  },
                  file: {
                    $ref: "#/components/schemas/File",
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
          description: "File with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Delete a file",
      tags: ["File"],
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
          description: "File successfully deleted",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Файл успешно удален",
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
          description: "File with the specified ID was not found",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default filePaths;
