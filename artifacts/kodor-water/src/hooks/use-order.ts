import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

// Simulated API definitions since there is no backend
export const orderSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  product: z.string().optional(),
  message: z.string().optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;

export function useSubmitOrder() {
  return useMutation({
    mutationFn: async (data: OrderInput) => {
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // In a real app we'd call the API here
      console.log("Order submitted:", data);
      
      return { success: true, message: "Заявка успешно отправлена" };
    },
  });
}
