import { z } from "zod";

export const businessTypes = [
  "DJ Owner",
  "Sound System Owner",
  "Event Organizer",
  "Audio Dealer",
  "Sound Engineer",
  "Other",
] as const;

export const registrationSchema = z.object({

  full_name: z
    .string()
    .trim()
    .min(2, "कृपया संपूर्ण नाव लिहा.")
    .max(100),

  mobile: z
    .string()
    .trim()
    .regex(
      /^[6-9][0-9]{9}$/,
      "कृपया योग्य 10 अंकी मोबाइल नंबर लिहा."
    ),

  business_name: z
    .string()
    .trim()
    .max(150)
    .optional()
    .default(""),

  business_type: z.enum(businessTypes),

  city: z
    .string()
    .trim()
    .min(2, "गाव किंवा शहर लिहा.")
    .max(100),

  taluka: z
    .string()
    .trim()
    .max(100)
    .optional()
    .default("")
    .transform((value) => value || "Not Specified"),

  district: z
    .string()
    .trim()
    .min(2, "जिल्हा लिहा.")
    .max(100),

  equipment_interest: z
    .string()
    .trim()
    .max(500)
    .optional()
    .default(""),

  registration_source: z
    .string()
    .trim()
    .max(100)
    .optional()
    .default("direct"),

  privacy_consent: z.literal(true),

  marketing_consent: z
    .boolean()
    .optional()
    .default(false),

});

export type RegistrationInput = z.infer<
  typeof registrationSchema
>;