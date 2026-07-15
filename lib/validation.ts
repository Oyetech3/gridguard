import { z } from "zod";

export const telemetrySchema = z.object({
  nodeId: z.string().min(1),
  status: z.enum(["ONLINE", "OUTAGE"]),
  timestamp: z.string().datetime().optional(),
});

export type TelemetryInput = z.infer<typeof telemetrySchema>;
