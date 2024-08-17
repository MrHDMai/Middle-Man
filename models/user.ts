import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_reset_token: string;
  is_verified: boolean;
  verification_token: string;
  profile: {
    bio: string;
    avatar: string;
  };
  settings: {
    alerts: {
      productChange: boolean;
      replies: boolean;
      newReviews: boolean;
    };
    darkMode: boolean;
  };
  subscriptions: [
    {
      subscription_type: string;
      subscription: mongoose.Schema.Types.ObjectId;
    }
  ];
  preferences: {
    categories: string[];
  };
  notifications: [
    {
      notification_type: string;
      message: string;
    }
  ];
  tokens: string[];
}

const userSchema = new mongoose.Schema<IUser>(
  {
    first_name: {
      type: String,
      required: true,
    },
    last_name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    password_reset_token: {
      type: String,
      default: ''
    },
    is_verified: {
      type: Boolean,
      default: false,
    },
    verification_token: {
      type: String,
      default: ''
    },
    profile: {
      bio: {
        type: String,
      },
      avatar: {
        type: String,
      },
    },
    settings: {
      alerts: {
        product_change: {
          type: Boolean,
          default: true,
        },
        replies: {
          type: Boolean,
          default: true,
        },
        new_reviews: {
          type: Boolean,
          default: true,
        },
      },
    },
    subscriptions: [
      {
        subscription_type: {
          type: String,
          required: true,
          enum: ["Company", "Product"],
        },
        subscription: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "subscriptionType",
        },
      },
    ],
    preferences: {
      categories: [],
    },
    notifications: [
      {
        notification_type: {
          type: String,
        },
        message: {
          type: String,
        },
      },
    ],
    tokens: [],
  },
  {
    timestamps: true,
    toObject: {
      transform: function(_, ret) {
        delete ret.password
        delete ret.password_reset_token
        delete ret.verification_token
        delete ret.tokens
      }
    },
    toJSON: {
      transform: function(_, ret) {
        delete ret.password
        delete ret.password_reset_token
        delete ret.verification_token
        delete ret.tokens
      }
    }
  }
);

export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);
