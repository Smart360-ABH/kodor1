import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useSubmitOrder, orderSchema, type OrderInput } from "@/hooks/use-order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const submitOrder = useSubmitOrder();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<OrderInput>({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = (data: OrderInput) => {
    submitOrder.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Успешно!",
          description: "Ваша заявка отправлена. Мы скоро свяжемся с вами.",
        });
        reset();
      }
    });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border/50">
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-gradient-to-br from-primary to-[#0A1628] p-10 md:p-16 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?w=800&fit=crop')] opacity-10 mix-blend-overlay object-cover" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Сотрудничество и заказы
              </h2>
              <p className="text-white/80 leading-relaxed mb-8">
                Оставьте заявку, если хотите стать дистрибьютором, заказать воду в офис или просто задать вопрос.
              </p>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="p-4 glass-dark rounded-xl">
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Телефон</p>
                <p className="font-medium text-lg">+7 (940) 999-00-00</p>
              </div>
              <div className="p-4 glass-dark rounded-xl">
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Email</p>
                <p className="font-medium text-lg">info@kodor-water.com</p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 md:p-16">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Имя</Label>
                  <Input 
                    id="name" 
                    placeholder="Ваше имя" 
                    className="bg-muted/50 border-transparent focus:bg-white h-12 rounded-xl"
                    {...register("name")}
                  />
                  {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон</Label>
                  <Input 
                    id="phone" 
                    placeholder="+7 (___) ___-__-__" 
                    className="bg-muted/50 border-transparent focus:bg-white h-12 rounded-xl"
                    {...register("phone")}
                  />
                  {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Сообщение (необязательно)</Label>
                <Textarea 
                  id="message" 
                  placeholder="Детали заказа или вопрос..." 
                  className="bg-muted/50 border-transparent focus:bg-white min-h-[120px] rounded-xl resize-none"
                  {...register("message")}
                />
              </div>

              <Button 
                type="submit" 
                disabled={submitOrder.isPending}
                className="w-full h-14 rounded-xl text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
              >
                {submitOrder.isPending ? "Отправка..." : "Отправить заявку"}
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
