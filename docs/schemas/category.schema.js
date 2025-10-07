const categorySchema = {
  type: "object",
  properties: {
    _id: {
      type: "string",
      description: "Category ID in ObjectId format",
      example: "507f1f77bcf86cd799439011",
      readOnly: true,
    },
    name: {
      type: "string",
      description: "Category name",
      example: "Guitars",
    },
    description: {
      type: "string",
      description: "Detailed description of the category",
      example: "String instruments such as acoustic, electric, and bass guitars" ,
    },
  },
};

export default categorySchema;
