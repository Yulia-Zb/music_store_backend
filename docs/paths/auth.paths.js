const authPaths = {
  "/auth/register": {
    post: {
      summary: "Register new user",
      tags: ["Auth"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                firstName: {
                  type: "string",
                  example: "Alex",
                },
                lastName: {
                  type: "string",
                  example: "Smith",
                },
                email: {
                  type: "string",
                  example: "alex.smith@mail.kz",
                },
                password: {
                  type: "string",
                  example: "Qwerty123!",
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "User successfully registered",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  message: {
                    type: "string",
                    example: "Новый пользователь успешно зарегистрирован",
                  },
                  user: {
                    $ref: "#/components/schemas/User",
                  },
                },
              },
            },
          },
        },
        409: {
          description: "Email already used",
        },
        422: {
          description: "Failed validation",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/auth/login": {
    post: {
      summary: "Login user",
      tags: ["Auth"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                email: {
                  type: "string",
                  example: "alex.smith@mail.kz",
                },
                password: {
                  type: "string",
                  example: "Qwerty123!",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Successful login, returns JWT",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  token: {
                    type: "string",
                    example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                  },
                },
              },
            },
          },
        },
        400: {
          description: "Invalid email or password",
        },
        422: {
          description: "Failed validation",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },
};

export default authPaths;
