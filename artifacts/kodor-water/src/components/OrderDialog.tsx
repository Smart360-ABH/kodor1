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
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { Droplets } from "lucide-react";

export function OrderDialog() {
  const { isOrderDialogOpen, closeOrder, selectedProduct } = useOrderDialog();
  const { t } = useLang();
  const { toast } = useToast();
  const submitOrder = useSubmitOrder();

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<OrderInput>({
    resolver: zodResolver(orderSchema),
  });

  useEffect(() => {
    if (selectedProduct) setValue("product", selectedProduct);
  }, [selectedProduct, setValue]);

  const onSubmit = (data: OrderInput) => {
    submitOrder.mutate(data, {
      onSuccess: () => {
        toast({ title: t.order.successTitle, description: t.order.successText });
        reset();
        closeOrder();
      },
    });
  };

  return (
    <Dialog open={isOrderDialogOpen} onOpenChange={closeOrder}>
      <DialogContent className="sm:max-w-[420px] rounded-2xl p-0 overflow-hidden border-0">
        <div className="bg-gradient-to-br from-primary to-secondary p-7 text-white text-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
            <Droplets size={22} strokeWidth={2} />
          </div>
          <DialogTitle className="text-2xl font-display font-bold relative z-10">
            {t.order.title}
          </DialogTitle>
          <DialogDescription className="text-white/75 mt-2 relative z-10 text-sm">
            {selectedProduct ? `${t.order.productPlaceholder}: ${selectedProduct}` : t.order.subtitle}
          </DialogDescription>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="dialog-name" className="text-sm">{t.order.namePlaceholder}</Label>
              <Input
                id="dialog-name"
                placeholder={t.order.namePlaceholder}
                {...register("name")}
                className="h-11 rounded-xl"
              />
              {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dialog-phone" className="text-sm">{t.order.phonePlaceholder}</Label>
              <Input
                id="dialog-phone"
                placeholder="+7 (___) ___-__-__"
                {...register("phone")}
                className="h-11 rounded-xl"
              />
              {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dialog-address" className="text-sm">{t.order.addressPlaceholder}</Label>
              <Input
                id="dialog-address"
                placeholder={t.order.addressPlaceholder}
                {...register("address")}
                className="h-11 rounded-xl"
              />
            </div>

            <Button
              type="submit"
              disabled={submitOrder.isPending}
              className="w-full h-12 rounded-xl bg-primary hover:bg-secondary font-semibold shadow-lg shadow-primary/20"
            >
              {submitOrder.isPending ? "..." : t.order.submitBtn}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
