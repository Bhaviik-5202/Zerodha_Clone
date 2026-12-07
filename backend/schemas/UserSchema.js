const { Schema } = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, "Your email address is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    username: {
      type: String,
      required: [true, "Your username is required"],
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Your password is required"],
      minlength: 6,
    },
    mobile: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true },
);

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const hash = await bcrypt.hash(this.password, 12);
  this.password = hash;
});

module.exports = { UserSchema };

