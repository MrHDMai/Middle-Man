"use server";
import bcrypt from "bcryptjs";

import {
  SignupFormSchema,
  LoginFormSchema,
  SingleEmailFormSchema,
  ResetPasswordFormSchema,
} from "@/lib/definitions";
import { connectDB } from "@/lib/db";
import User from "@/models/user";
import { createSession, deleteSession, encrypt } from "../lib/session";
import { redirect } from "next/navigation";
import { sendMail } from "@/lib/mail";
import Organization from "@/models/organization";
import { getUsersOrganizations } from "./organization";

export async function signup(state: unknown, formData: FormData) {
  let redirectPath: string | null = null;
  try {
    await connectDB();
    // Validate form fields
    const validatedFields = SignupFormSchema.safeParse({
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    // If any form fields are invalid, return early
    if (!validatedFields.success) {
      console.log(validatedFields.error.flatten().fieldErrors);
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { first_name, last_name, email, password } = validatedFields.data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return {
        errors: {
          existingUser: "This email is already in use.",
        },
      };
    }

    const verification_token = await encrypt({ email }, "1d");

    const user = new User({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      verification_token,
    });

    console.log(user);

    const defaultOrganization = new Organization({
      creator: user._id,
      name: `${user.first_name}'s Organization`,
    });

    await Promise.all([user.save(), defaultOrganization.save()]);

    const verificationUrl = `http://localhost:3000/verify-account?id=${verification_token}`;

    // send mail
    sendMail({
      to: email,
      subject: "Verify Account",
      text: verificationUrl,
    });

    await createSession(user.id);
    redirectPath = `/dashboard/organizations/${defaultOrganization._id}/overview`;
  } catch (e) {
    console.log(e);
  } finally {
    if (redirectPath) {
      redirect(redirectPath);
    }
  }
}

export async function login(state: unknown, formData: FormData) {
  let redirectPath: string | null = null;
  try {
    await connectDB();
    // Validate form fields
    const validatedFields = LoginFormSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    // If any form fields are invalid, return early
    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { email, password } = validatedFields.data;

    const user = await User.findOne({ email });

    if (!user) {
      return {
        error: "Unable to login",
      };
    }

    const isMatch = bcrypt.compare(password, user.password);

    if (!isMatch) {
      return {
        error: "Unable to login",
      };
    }

    await createSession(user.id);

    const orgs = await getUsersOrganizations();
    const firstOrg = orgs[0];
    if (firstOrg) {
      redirectPath = `/dashboard/organizations/${firstOrg._id}/overview`
    }
  } catch (e) {
    console.log(e);
  } finally {
    if (redirectPath) {
      redirect(redirectPath);
    }
  }
}

export async function logout() {
  deleteSession();
  redirect("/login");
}

export async function verifyUser(token: string) {
  try {
    await connectDB();

    const user = await User.find({ verification_token: token });

    if (!user) {
      return {
        error: "Could not verify account",
      };
    }

    return { user };
  } catch (e) {
    console.log(e);
  }
}

export async function requestPasswordReset(state: unknown, formData: FormData) {
  try {
    await connectDB();
    // Validate form fields
    const validatedFields = SingleEmailFormSchema.safeParse({
      email: formData.get("email"),
    });

    // If any form fields are invalid, return early
    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { email } = validatedFields.data;

    const token = await encrypt({ email }, "1d");
    const user = await User.findOneAndUpdate(
      { email },
      { password_reset_token: token }
    );
    console.log(user);
    const url = `http://localhost:3000/reset-password?id=${token}`;

    sendMail({
      to: email,
      subject: "Reset Password",
      text: url,
    });
  } catch (e) {
    console.log(e);
  }
}

export async function resetPassword(state: unknown, formData: FormData) {
  try {
    await connectDB();
    // Validate form fields
    const validatedFields = ResetPasswordFormSchema.safeParse({
      id: formData.get("id"),
      password: formData.get("password"),
      confirm_password: formData.get("confirm_password"),
    });

    // If any form fields are invalid, return early
    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { id, password } = validatedFields.data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.findOneAndUpdate(
      {
        password_reset_token: id,
      },
      {
        password: hashedPassword,
        password_reset_token: "",
      }
    );

    if (!user) {
      console.log("Couldnt find user");
    }
  } catch (e) {
    console.log(e);
  }
}
