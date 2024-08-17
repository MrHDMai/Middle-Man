import mongoose from "mongoose";

export interface ICluster extends mongoose.Document {}

const clusterSchema = new mongoose.Schema<ICluster>({});

export default mongoose.models.Cluster ||
  mongoose.model<ICluster>("Cluster", clusterSchema);
