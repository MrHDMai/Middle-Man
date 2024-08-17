"use server"
import {  verifySession } from "@/lib/dal";
import { connectDB } from "@/lib/db";
import { OrganizationFormSchema } from "@/lib/definitions";
import Organization from "@/models/organization";
import { redirect } from "next/navigation";

export async function createOrganization(state: unknown, formData: FormData) {
  let redirectPath: string | null = null
  try {
    const data = await verifySession()  
    const userId = data?.userId

    const validatedFields = OrganizationFormSchema.safeParse({
      name: formData.get("name"),
      description: formData.get("description"),
    });

    if (!validatedFields.success) {
      console.log(validatedFields.error.flatten().fieldErrors);
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const {
      name,
      description,
    } = validatedFields.data;

    // const existingProduct = await Organization.findOne({ name });

    const org = new Organization({
      creator: userId,
      name,
      description,
    });

    console.log(org);

    await org.save();

  } catch (e) {
    console.log(e);
  } 
};

export const updateProduct = async () => {

}

export const deleteProduct = async () => {

}

export const getOrganization = async (id: string) => {
  try {
    await connectDB()

    const product = await Organization.findOne({ _id: id })

    if (!product) {
      return {
        errors: {
          noProduct: "Product not found"
        }
      }
    }

    return product
  } catch (e) {
    console.log(e)
  }
}

export const getUsersOrganizations = async (limit?: number, skip?: number, sort?: any) => {
    try {
      const session = await verifySession()

      if (!session?.userId) {
        console.log("user id not found")
        return
      }

      await connectDB()

      const orgs = await Organization.find({ creator: session.userId })
      // .limit(limit || 20)
      // .skip(skip || 0)
      // .sort(sort || { name: 'asc' })

      if (!orgs.length) {
        return {
          errors: {
            noProducts: "No Orgnaizations found"
          }
        }
      }

      return JSON.parse(JSON.stringify(orgs))
    } catch (e) {
      console.log(e)
    }
}