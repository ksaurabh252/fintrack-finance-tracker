const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { ROLES, USER_STATUS } = require("../utils/constants");

// Define the blueprint for the User collection
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },

    role: {
      type: String,
      // Validates that the role matches one of our defined constants
      enum: {
        values: Object.values(ROLES),
        message: "Role must be viewer, analyst, or admin",
      },
      default: ROLES.VIEWER,
    },

    status: {
      type: String,
      enum: {
        values: Object.values(USER_STATUS),
        message: "Status must be active or inactive",
      },
      default: USER_STATUS.ACTIVE,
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

// ---------- Pre-save Hook ----------
// Middleware that runs automatically before a user document is saved
userSchema.pre("save", async function (next) {
  // Skip hashing if the password field hasn't changed
  if (!this.isModified("password")) {
    return;
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    console.log(error);
  }
});

// ---------- Instance Method ----------
// Helper function to verify passwords during login
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ---------- Transform Output ----------
// Customizes the object representation of the user
// This ensures sensitive info is never accidentally sent to the frontend
userSchema.methods.toJSON = function () {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.__v;
  return userObject;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
