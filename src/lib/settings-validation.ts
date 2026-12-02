import { z } from "zod";

export const eventSettingsSchema = z.object({
  registration_open: z.boolean(),

  gate_entry_open: z.boolean(),

  capacity: z
    .number()
    .int()
    .min(1)
    .max(1000000)
    .nullable(),
});

export type EventSettingsInput = z.infer<
  typeof eventSettingsSchema
>;

export type EventSettings = EventSettingsInput & {
  id: string;
  title: string;
  organizer: string;
  event_date: string;
  start_time: string;
  end_time: string;
  venue: string;
  contact_number: string | null;
};