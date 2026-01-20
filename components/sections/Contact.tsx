"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { useToast } from "@/components/ui/toast";
import { MapPin, Phone, Mail, Clock, Send, Loader2, User, MessageSquare } from "lucide-react";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "+92 325 0802070",
    href: "tel:+923250802070",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@aszstichting.com",
    href: "mailto:info@aszstichting.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Karachi, Sindh, Pakistan",
    href: "https://maps.google.com/?q=Karachi,Pakistan",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Sat: 9AM - 7PM | Sun: Closed",
    href: "#",
  },
];

// Google Maps Embed URL - Karachi, Pakistan
const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462565.7654535434!2d66.59499747631227!3d24.860964744284146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1706024567890!5m2!1sen!2s";

// WhatsApp Configuration (Replace with your actual WhatsApp number)
const WHATSAPP_NUMBER = "923250802070"; // Format: Country code + number (no + or spaces)
const WHATSAPP_MESSAGE = "Hi! I'm interested in your bespoke tailoring services. Can you help me?";

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function Contact() {
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Call API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message');
      }

      // Show success toast
      showToast(result.message || "Thank you! We'll get back to you within 24 hours.", "success");

      // Reset form
      reset();
    } catch (error) {
      // Show error toast
      const errorMessage = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      showToast(errorMessage, "error");
      console.error("Form submission error:", error);
    }
  };

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="min-h-screen flex items-center py-16 xs:py-20 md:py-24 bg-secondary/20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Get In <span className="text-accent">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Ready to start your bespoke journey? Contact us today to schedule 
              a consultation with our expert tailors.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill out the form below and we&apos;ll respond within 24 hours
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        {...register("name")}
                        className={`pl-9 xs:pl-10 ${errors.name ? "border-red-500" : ""}`}
                      />
                    </div>
                    <FormError message={errors.name?.message} />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        {...register("email")}
                        className={`pl-9 xs:pl-10 ${errors.email ? "border-red-500" : ""}`}
                      />
                    </div>
                    <FormError message={errors.email?.message} />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number (Optional)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        {...register("phone")}
                        className={`pl-10 ${errors.phone ? "border-red-500" : ""}`}
                      />
                    </div>
                    <FormError message={errors.phone?.message} />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Textarea
                        id="message"
                        placeholder="Tell us about your requirements..."
                        rows={5}
                        {...register("message")}
                        className={`pl-10 ${errors.message ? "border-red-500" : ""}`}
                      />
                    </div>
                    <FormError message={errors.message?.message} />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    We respect your privacy. Your information is secure with us.
                  </p>
                </form>

                {/* WhatsApp CTA */}
                <div className="mt-6 pt-6 border-t border-border">
                  <Button
                    onClick={handleWhatsAppClick}
                    variant="outline"
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white border-none group"
                  >
                    <WhatsAppIcon className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                    Chat with us on WhatsApp
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    Get instant replies on WhatsApp
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Info Cards */}
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                {CONTACT_INFO.map((info) => {
                  const Icon = info.icon;
                  return (
                    <Card 
                      key={info.label} 
                      className="hover:shadow-lg transition-all duration-300 hover:border-accent/50 group"
                    >
                      <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                          <Icon className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{info.label}</h3>
                          {info.href !== "#" ? (
                            <a
                              href={info.href}
                              target={info.href.startsWith("http") ? "_blank" : undefined}
                              rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="text-sm text-muted-foreground hover:text-accent transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-sm text-muted-foreground">{info.value}</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Google Maps */}
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video relative">
                    <iframe
                      src={GOOGLE_MAPS_EMBED}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="ASZ Stichting Location"
                      className="absolute inset-0"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* WhatsApp Quick Contact Card */}
              {/* <Card className="bg-gradient-to-br from-[#25D366]/10 to-[#20BD5A]/5 border-[#25D366]/30 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center">
                      <WhatsAppIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">
                        WhatsApp Us
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Get instant responses
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleWhatsAppClick}
                    variant="default"
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#20BD5A]"
                  >
                    Start Chat
                    <MessageSquare className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card> */}

              {/* Visit Showroom Card */}
              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-accent/30">
                <CardContent className="p-6 text-center">
                  <h3 className="font-display text-xl font-semibold mb-2">
                    Visit Our Showroom
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Experience our fabrics in person and get a personalized consultation
                  </p>
                  <Button variant="outline" asChild>
                    <a 
                      href="https://maps.google.com/?q=Fashion+Avenue+NY"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="mr-2 h-4 w-4" />
                      Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-4 right-4 xs:bottom-6 xs:right-6 z-[100] w-12 h-12 xs:w-14 xs:h-14 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full shadow-2xl flex items-center justify-center group hover:scale-110 transition-all duration-300 animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-6 xs:h-7 xs:w-7 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-3 h-3 xs:w-4 xs:h-4 bg-red-500 rounded-full animate-pulse" />
      </button>
    </section>
  );
}
