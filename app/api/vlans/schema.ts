import { z } from "zod";

const schema = z.object({
  vlanName: z.string().min(3),
  vlanId: z.string().min(1),
  description: z.string().optional(),
});

export default schema;
