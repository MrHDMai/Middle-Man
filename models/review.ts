import mongoose from 'mongoose'

export interface IReview extends mongoose.Document {
    reviewer: mongoose.Schema.Types.ObjectId;
    review_type: string;
    target: mongoose.Schema.Types.ObjectId;
    rating: number;
    message: string;
}

const reviewSchema = new mongoose.Schema<IReview>({
    reviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    review_type: {
        type: String,
        required: true,
        enum: ["Company", "Product"]
    },
    target: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'reviewType'
    },
    rating: {
        type: Number,
        required: true,
        default: 5,
        min: 0,
        max: 5
    },
    message: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

export default mongoose.models.Review || mongoose.model<IReview>("Review", reviewSchema)