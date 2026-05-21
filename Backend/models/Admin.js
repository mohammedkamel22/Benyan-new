// Super Admin Model for Seed Data and Admin Management

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, "Username is required"] },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
  },
  { timestamps: true },
);

// Hooks
// pre hook بتسخدم عامة لما قبل ما يحصل حدث معين في السيستم بتاعي عشان اعمل حاجة معينة قبل الحدث ده يحصل
// هنستخدم hook اسمه pre عشان نعمل تشفير لكلمة السر قبل ما تتخزن في قاعدة البيانات
adminSchema.pre("save", async function (next) {
  //لو arrow fuction مش هنستخدم next اصلا
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10); // 10 هو عدد ال rounds اللي هتستخدم في عملية التشفير كل ما زاد العدد كل ما زادت قوة التشفير بس كمان زاد الوقت اللي بيحتاجه للتشفير
});

// using arrow function
// adminSchema.pre("save", async  ()=> {
//   if (!this.isModified("password")) return;
//   this.password = await bcrypt.hash(this.password, 10);
// });

// .methods دي object جوا schema جوا الmongooese  وهي بتستخدم عشان نضيف method جديدة لل schema بتاعنا يعني انا ممكن اضيف method و بعد كده بكتب .newMethodName و اعمل بيها اي حاجة انا عايزها في السيستم بتاعي
// هنا مثلا انا عمل method جديده اسمها comparePassword و دي وظيفتها انها بتقارن بين كلمة السر اللي المستخدم دخلها و كلمة السر اللي موجودة في قاعدة البيانات بعد ما تتشفر عشان اتاكد ان المستخدم دخل كلمة السر الصحيحة
adminSchema.methods.comparePassword = async function (matchedPassword) {
  return await bcrypt.compare(matchedPassword, this.password);
};

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
