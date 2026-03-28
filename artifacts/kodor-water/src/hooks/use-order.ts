import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

export const orderSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  product: z.string().optional(),
  address: z.string().optional(),
  message: z.string().optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;

export function useSubmitOrder() {
  return useMutation({
    mutationFn: async (data: OrderInput) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Order submitted:", data);
      return { success: true };
    },
  });
}
