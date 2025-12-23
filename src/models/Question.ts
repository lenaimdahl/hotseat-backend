import mongoose, { Schema } from "mongoose";

export interface Question {
  text: string;
  createdAt: Date;
}

const QuestionSchema = new Schema<Question>({
  text: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now, expires: 86400 },
});

export default mongoose.model<Question>("Question", QuestionSchema);
