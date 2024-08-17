import mongoose from "mongoose";

export interface IPermissions extends mongoose.Document {
    member: mongoose.Schema.Types.ObjectId;
    accessible_clusters: [];
    view_job_results: boolean;
    receive_alerts: boolean;
    create_jobs: boolean;
    edit_jobs: boolean;
    run_jobs: boolean;
    view_clusters: boolean;
    manage_users: boolean;
    assign_permissions: boolean;
    manage_clusters: boolean;
    configure_alerts: boolean;
    create_reports: boolean;
    restart_jobs: boolean;
    manage_integrations: boolean;
    export_data: boolean;
    view_activity_logs: boolean;
    audit_system_logs: boolean;
    view_metrics: boolean;
    edit_org_settings: boolean;
    manage_billing_info: boolean;
    manage_security_settings: boolean;
    perform_backups: boolean;
    manage_resource_tags: boolean;
}

const permissionsSchema = new mongoose.Schema<IPermissions>({
    member: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Member'
    },
    accessible_clusters: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cluster'
    }],
    view_job_results: {
        type: Boolean,
        default: true
    },
    receive_alerts: {
        type: Boolean,
        default: true
    },
    create_jobs: {
        type: Boolean,
        default: true
    },
    edit_jobs: {
        type: Boolean,
        default: true
    },
    run_jobs: {
        type: Boolean,
        default: true
    },
    view_clusters: {
        type: Boolean,
        default: true
    },
    manage_users: {
        type: Boolean,
        default: true
    },
    assign_permissions: {
        type: Boolean,
        default: true
    },
    manage_clusters: {
        type: Boolean,
        default: true
    },
    configure_alerts: {
        type: Boolean,
        default: true
    },
    create_reports: {
        type: Boolean,
        default: true
    },
    restart_jobs: {
        type: Boolean,
        default: true
    },
    manage_integrations: {
        type: Boolean,
        default: true
    },
    export_data: {
        type: Boolean,
        default: true
    },
    view_activity_logs: {
        type: Boolean,
        default: true
    },
    audit_system_logs: {
        type: Boolean,
        default: true
    },
    view_metrics: {
        type: Boolean,
        default: true
    },
    edit_org_settings: {
        type: Boolean,
        default: true
    },
    manage_billing_info: {
        type: Boolean,
        default: true
    },
    manage_security_settings: {
        type: Boolean,
        default: true
    },
    perform_backups: {
        type: Boolean,
        default: true
    },
    manage_resource_tags: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

export default mongoose.models.Permissions ||
  mongoose.model<IPermissions>("Permissions", permissionsSchema);