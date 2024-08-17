import mongoose from "mongoose";

export interface IMember extends mongoose.Document {
    user: mongoose.Schema.Types.ObjectId;
    organization: mongoose.Schema.Types.ObjectId;
    permissions: mongoose.Schema.Types.ObjectId; 
    role: string;
}

const memberSchema = new mongoose.Schema<IMember>({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
        required: true
    },
    permissions: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Permissions',
        required: true
    },
    role: {
        type: String,
        enum: ['Member', 'Admin', 'Owner'],
        required: true
    }
}, {
    timestamps: true
});

export default mongoose.models.Member ||
  mongoose.model<IMember>("Member", memberSchema);