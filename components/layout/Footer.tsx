import Link from "next/link";
import { Scissors, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-4 py-10 xs:py-12 md:py-16">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 xs:gap-8">
          {/* Brand Section */}
          <div className="space-y-3 xs:space-y-4 xs:col-span-2 lg:col-span-1">
            <Link href="#home" className="flex items-center gap-2 group">
              <div className="p-1.5 xs:p-2 rounded-lg bg-primary text-primary-foreground">
                <Scissors className="h-4 w-4 xs:h-5 xs:w-5" />
              </div>
              <span className="text-lg xs:text-xl font-display font-bold">
                ASZ Stichting
              </span>
            </Link>
            <p className="text-xs xs:text-sm text-muted-foreground max-w-xs">
              Crafting exceptional garments with precision, style, and timeless elegance since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base xs:text-lg font-semibold mb-3 xs:mb-4">Quick Links</h3>
            <ul className="space-y-1.5 xs:space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs xs:text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-base xs:text-lg font-semibold mb-3 xs:mb-4">Contact</h3>
            <ul className="space-y-1.5 xs:space-y-2 text-xs xs:text-sm text-muted-foreground">
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.address}</li>
              <li className="pt-1.5 xs:pt-2 font-medium text-foreground">{CONTACT_INFO.hours}</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-display text-base xs:text-lg font-semibold mb-3 xs:mb-4">Follow Us</h3>
            <div className="flex gap-2 xs:gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = 
                  social.icon === "Facebook" ? Facebook :
                  social.icon === "Instagram" ? Instagram :
                  social.icon === "Twitter" ? Twitter : Linkedin;
                
                return (
                  <Link
                    key={social.platform}
                    href={social.href}
                    className="p-2 rounded-lg bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon className="h-4 w-4 xs:h-5 xs:w-5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 xs:mt-10 md:mt-12 pt-6 xs:pt-8 border-t border-border">
          <div className="flex flex-col xs:flex-row justify-between items-center gap-3 xs:gap-4">
            <p className="text-xs xs:text-sm text-muted-foreground">
              © {new Date().getFullYear()} ASZ Stichting. All rights reserved.
            </p>
            <div className="flex gap-4 xs:gap-6 text-xs xs:text-sm text-muted-foreground">
              <Link href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
