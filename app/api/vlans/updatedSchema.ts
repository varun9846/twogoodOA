import { z } from "zod";

const updateSchema = z.object({
  vlanName: z.string().min(3),
  vlanId: z.string().min(1),
  description: z.string(),
});
export default updateSchema;
