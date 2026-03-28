import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useOrderDialog } from "@/context/OrderContext";
import { useSubmitOrder, orderSchema, type OrderInput } from "@/hooks/use-order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export function OrderDialog() {
  const { isOrderDialogOpen, closeOrder, selectedProduct } = useOrderDialog();
  const { toast } = useToast();
  const submitOrder = useSubmitOrder();

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<OrderInput>({
    resolver: zodResolver(orderSchema)
  });

  // Pre-fill product if opened from catalog
  useEffect(() => {
    if (selectedProduct) {
      setValue("product", selectedProduct);
    }
  }, [selectedProduct, setValue]);

  const onSubmit = (data: OrderInput) => {
    submitOrder.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Заказ оформлен!",
          description: "Наш менеджер свяжется с вами для уточнения деталей доставки.",
        });
        reset();
        closeOrder();
      }
    });
  };

  return (
    <Dialog open={isOrderDialogOpen} onOpenChange={closeOrder}>
      <DialogContent className="sm:max-w-[425px] rounded-2xl p-0 overflow-hidden border-0">
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
          <DialogTitle className="text-2xl font-display font-bold relative z-10">
            Оформление заказа
          </DialogTitle>
          <DialogDescription className="text-white/80 mt-2 relative z-10">
            {selectedProduct ? `Выбранный товар: ${selectedProduct}` : "Оставьте контакты, и мы перезвоним"}
          </DialogDescription>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dialog-name">Ваше имя</Label>
              <Input 
                id="dialog-name" 
                placeholder="Иван" 
                {...register("name")}
                className="h-12 rounded-xl"
              />
              {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dialog-phone">Телефон</Label>
              <Input 
                id="dialog-phone" 
                placeholder="+7 (___) ___-__-__" 
                {...register("phone")}
                className="h-12 rounded-xl"
              />
              {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
            </div>

            <Button 
              type="submit" 
              disabled={submitOrder.isPending}
              className="w-full h-12 rounded-xl mt-4 bg-primary hover:bg-primary/90"
            >
              {submitOrder.isPending ? "Отправка..." : "Подтвердить"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
