import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MessageSquare, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Nome deve ter pelo menos 2 caracteres" })
    .max(100, { message: "Nome deve ter no máximo 100 caracteres" }),
  phone: z.string()
    .trim()
    .min(10, { message: "Telefone deve ter pelo menos 10 dígitos" })
    .max(15, { message: "Telefone deve ter no máximo 15 dígitos" })
    .regex(/^[\d\s\-\(\)\+]+$/, { message: "Formato de telefone inválido" }),
  email: z.string()
    .trim()
    .email({ message: "Email inválido" })
    .max(255, { message: "Email deve ter no máximo 255 caracteres" }),
  message: z.string()
    .trim()
    .min(10, { message: "Mensagem deve ter pelo menos 10 caracteres" })
    .max(1000, { message: "Mensagem deve ter no máximo 1000 caracteres" }),
  interest: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  title?: string;
  subtitle?: string;
  defaultInterest?: string;
}

const ContactForm = ({ 
  title = "Entre em Contato", 
  subtitle = "Nossos consultores estão prontos para atendê-lo",
  defaultInterest = ""
}: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      interest: defaultInterest,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create WhatsApp message
      const message = `Olá! Meu nome é ${data.name}.
      
Telefone: ${data.phone}
Email: ${data.email}
${data.interest ? `Interesse: ${data.interest}` : ''}

Mensagem: ${data.message}`;

      const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
      
      // Create email link
      const emailSubject = data.interest ? `Interesse em ${data.interest}` : 'Contato - Site Luxury Imóveis';
      const emailBody = `Nome: ${data.name}
Telefone: ${data.phone}
Email: ${data.email}
${data.interest ? `Interesse: ${data.interest}` : ''}

Mensagem:
${data.message}`;

      const emailUrl = `mailto:contato@luxuryimoveis.com.br?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      
      setIsSubmitted(true);
      toast({
        title: "Formulário enviado com sucesso!",
        description: "Escolha como gostaria de finalizar o contato:",
      });

      // Show contact options
      setTimeout(() => {
        const choice = window.confirm("Clique em 'OK' para WhatsApp ou 'Cancelar' para Email");
        if (choice) {
          window.open(whatsappUrl, '_blank');
        } else {
          window.open(emailUrl, '_blank');
        }
      }, 1000);

    } catch (error) {
      toast({
        title: "Erro ao enviar formulário",
        description: "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    reset();
  };

  if (isSubmitted) {
    return (
      <div className="card-luxury p-8 text-center max-w-md mx-auto">
        <CheckCircle className="mx-auto mb-4 text-accent" size={48} />
        <h3 className="text-2xl font-serif font-bold text-luxury mb-4">
          Formulário Enviado!
        </h3>
        <p className="text-muted-foreground mb-6">
          Obrigado pelo seu interesse. Em breve entraremos em contato.
        </p>
        <div className="flex flex-col gap-3">
          <Button
            className="btn-whatsapp"
            onClick={() => window.open(`https://wa.me/5511999999999?text=Olá! Enviei o formulário pelo site e gostaria de mais informações.`, '_blank')}
          >
            <MessageSquare size={20} />
            Continuar no WhatsApp
          </Button>
          <Button
            variant="outline"
            onClick={resetForm}
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Enviar Novo Formulário
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="card-luxury p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-serif font-bold text-luxury mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Nome Completo *
          </label>
          <Input
            {...register("name")}
            placeholder="Seu nome completo"
            className={`${errors.name ? "border-destructive" : ""}`}
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Phone and Email */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Telefone *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                {...register("phone")}
                placeholder="(11) 99999-9999"
                className={`pl-10 ${errors.phone ? "border-destructive" : ""}`}
              />
            </div>
            {errors.phone && (
              <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                {...register("email")}
                type="email"
                placeholder="seu@email.com"
                className={`pl-10 ${errors.email ? "border-destructive" : ""}`}
              />
            </div>
            {errors.email && (
              <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Interest */}
        {defaultInterest && (
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Interesse
            </label>
            <Input
              {...register("interest")}
              value={defaultInterest}
              readOnly
              className="bg-muted"
            />
          </div>
        )}

        {/* Message */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Mensagem *
          </label>
          <Textarea
            {...register("message")}
            placeholder="Conte-nos sobre seu interesse, dúvidas ou como podemos ajudá-lo..."
            rows={4}
            className={`${errors.message ? "border-destructive" : ""}`}
          />
          {errors.message && (
            <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-hero"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2" />
              Enviando...
            </>
          ) : (
            <>
              <Send size={18} className="mr-2" />
              Enviar Mensagem
            </>
          )}
        </Button>

        {/* Contact Options */}
        <div className="text-center pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">
            Ou entre em contato diretamente:
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              type="button"
              className="btn-whatsapp"
              onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre os imóveis.', '_blank')}
            >
              <MessageSquare size={18} />
              WhatsApp
            </Button>
            <Button
              type="button"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              onClick={() => window.open('mailto:contato@luxuryimoveis.com.br?subject=Interesse em Imóveis', '_blank')}
            >
              <Mail size={18} className="mr-2" />
              Email
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;