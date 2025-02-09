import * as z from "zod";

export const editUserformSchema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    bio: z.string().max(500, { message: "Bio must not exceed 500 characters" }),
    gender: z.enum(["MALE", "FEMALE"]).optional(),
    preferredGender: z.enum(["MALE", "FEMALE"]).optional(),
    dateOfBirth: z.date().optional(),
    interests: z
      .array(z.string())
      .min(1, { message: "Select at least one interest" })
      .max(3, { message: "Select at most 3 interests" }),
  })
  .refine(
    (data) => {
      if (!data.gender) {
        return false;
      }
      return true;
    },
    {
      message: "gender is required",
      path: ["gender"],
    },
  )
  .refine(
    (data) => {
      if (!data.preferredGender) {
        return false;
      }
      return true;
    },
    {
      message: "preferred gender is required",
      path: ["preferredGender"],
    },
  )
  .refine(
    (data) => {
      if (!data.dateOfBirth) {
        return false;
      }
      return true;
    },
    {
      message: "date of birth is required",
      path: ["dateOfBirth"],
    },
  );

export type editUserFormValues = z.infer<typeof editUserformSchema>;
