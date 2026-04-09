// Mongoose schema and model for Financial Record (Income/Expense)

const mongoose = require("mongoose");
const { RECORD_TYPES, CATEGORIES } = require("../utils/constants");

// Define the blueprint for individual financial entries
const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },

    type: {
      type: String,
      required: [true, "Type is required"],
      enum: {
        values: Object.values(RECORD_TYPES),
        message: "Type must be income or expense",
      },
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      lowercase: true,
      enum: {
        values: CATEGORIES,
        message: "Invalid category. Allowed: " + CATEGORIES.join(", "),
      },
    },

    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [200, "Notes cannot exceed 200 characters"],
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "CreatedBy user reference is required"],
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// ---------- Transform Output ----------
/**
 * Customizes the JSON output sent to the client.
 * Removes the Mongoose internal version key (__v).
 */
recordSchema.methods.toJSON = function () {
  const recordObject = this.toObject();
  delete recordObject.__v;
  return recordObject;
};

const Record = mongoose.model("Record", recordSchema);

module.exports = Record;
