const productSchema = {
  type: "object",
  properties: {
    _id: {
      type: "string",
      description: "Product ID in ObjectId format",
      example: "507f1f77bcf86cd799439011",
      readOnly: true,
    },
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
      $ref: "#/components/schemas/File",
    },
    category: {
      $ref: "#/components/schemas/Category",
    },
  },
};

export default productSchema;
