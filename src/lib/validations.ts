import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  projectType: z.string().min(1, "Please choose a project type."),
  budget: z.string().min(1, "Please select an estimated budget."),
  location: z.string().trim().min(2, "Please tell us where the project is located."),
  message: z.string().trim().min(20, "Please share a little more about your project (at least 20 characters)."),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

/** Replace this mock with a POST request to the studio's enquiry API when one exists. */
export async function submitEnquiryMock(values: EnquiryValues) {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { status: "demo" as const };
}
