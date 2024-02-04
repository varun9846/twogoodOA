import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  role: z.string(),
  isActive: z.boolean(),
});
export default updateSchema;
