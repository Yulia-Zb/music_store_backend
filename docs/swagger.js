import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
// Swagger Schemas
import userSchema from "./schemas/user.schema.js";
import productSchema from "./schemas/product.schema.js";
import categorySchema from "./schemas/category.schema.js";
import fileSchema from "./schemas/file.schema.js";
import orderSchema from "./schemas/order.schema.js";
// Swagger paths
import authPaths from "./paths/auth.paths.js";
import userPaths from "./paths/user.paths.js";
import productPaths from "./paths/product.paths.js";
import categoryPaths from "./paths/category.paths.js";
import filePaths from "./paths/file.paths.js";
import orderPaths from "./paths/order.paths.js";

const swaggerDoc = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Music Store Application",
      version: "1.0.0",
      description: "API for a music store",
    },

    components: {
      schemas: {
        User: userSchema,
        Product: productSchema,
        Category: categorySchema,
        File: fileSchema,
        Order: orderSchema,
      },
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    paths: { ...authPaths, ...userPaths, ...productPaths, ...categoryPaths, ...filePaths, ...orderPaths },
  },
  apis: [],
});

export function setupSwagger(app) {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}
