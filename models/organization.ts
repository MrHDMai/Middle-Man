import mongoose from "mongoose";

export interface IOrganization extends mongoose.Document {
    name: string;
    creator: mongoose.Schema.Types.ObjectId;
    description: string;
    members: [];
    clusters: [];
}

const orgSchema = new mongoose.Schema<IOrganization>({
    name: {
        type: String,
        required: true
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    description: {
        type: String
    },
    // members: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'Member'
    // }],
    // clusters: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Cluster",
    // }]
}, {
    timestamps: true
});

orgSchema.virtual('members', { ref: 'Member', localField: '_id', foreignField: 'organization' })
orgSchema.virtual('clusters', { ref: 'Cluster', localField: '_id', foreignField: 'organization' })

export default mongoose.models.Organization ||
  mongoose.model<IOrganization>("Organization", orgSchema);
