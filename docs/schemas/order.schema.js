const orderSchema = {
  type: "object",
  properties: {
    _id: {
      type: "string",
      description: "Order ID in ObjectId format",
      example: "507f1f77bcf86cd799439011",
      readOnly: true,
    },
    user: {
      $ref: "#/components/schemas/User",
    },
    products: {
      type: "array",
      description: "List of products included in the order",
      items: {
        type: "object",
        properties: {
          product: {
            $ref: "#/components/schemas/Product",
          },
          quantity: {
            type: "number",
            description: "Quantity of the product in the order",
            example: 2,
          },
        },
      },
    },
    totalPrice: {
      type: "number",
      description: "Total amount of the order (calculated automatically)",
      example: 35000,
      readOnly: true,
    },
    createdAt: {
      type: "string",
      format: "date-time",
      description: "Date and time when the order was created",
      example: "2025-10-05T14:48:00.000Z",
    },
  },
};

export default orderSchema;
