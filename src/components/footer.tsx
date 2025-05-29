import { Container } from "@/components/container";
import { MainRoutes } from "@/lib/helpers";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  hoverColor: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, hoverColor }) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-white p-3 rounded-full transition-all ${hoverColor}`}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      {icon}
    </motion.a>
  );
};

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ to, children }) => {
  return (
    <motion.li
      whileHover={{ scale: 1.05, color: "#ff6f61" }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={to}
        className="text-white hover:text-gray-300 hover:underline transition-all"
      >
        {children}
      </Link>
    </motion.li>
  );
};

export const Footer = () => {
  return (
    <div className="w-full bg-gradient-to-br from-[#0a0114] via-[#1a0238] to-[#0a0114] text-gray-300 py-8 px-4 sm:px-6 lg:px-8">
      <Container>
        <div className="text-center mb-8">
          <h2 className=" text-3xl sm:text-4xl font-bold text-white">
            AI-PrepMate
          </h2>
          <p className="text-gray-400 mt-2">Your AI-powered career companion</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-bold text-lg mb-3 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {MainRoutes.map((route) => (
                <FooterLink key={route.href} to={route.href}>
                  {route.label}
                </FooterLink>
              ))}
            </ul>
          </motion.div>

          {/* About Us */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-bold text-lg mb-3 text-white">About Us</h3>
            <p className="text-gray-400 leading-relaxed">
              We are committed to empowering your career growth by providing
              AI-driven tools and resources to help you succeed in your
              professional journey.
            </p>
          </motion.div>

          {/* Contact + Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-bold text-lg mb-3 text-white">Contact Us</h3>
            <p className="text-gray-400 mb-3">
              The Legacy Builder Club, DBUU
            </p>
            <div className="flex justify-center sm:justify-start gap-4 flex-wrap">
              <SocialLink
                href="https://facebook.com"
                icon={<Facebook size={28} />}
                hoverColor="hover:bg-blue-700"
              />
              <SocialLink
                href="https://twitter.com"
                icon={<Twitter size={28} />}
                hoverColor="hover:bg-blue-500"
              />
              <SocialLink
                href="https://instagram.com"
                icon={<Instagram size={28} />}
                hoverColor="hover:bg-pink-600"
              />
              <SocialLink
                href="https://linkedin.com"
                icon={<Linkedin size={28} />}
                hoverColor="hover:bg-blue-700"
              />
            </div>
          </motion.div>
        </div>

        <div className="text-center text-gray-400 mt-8 text-sm">
          <p>
            &copy; {new Date().getFullYear()} AI-PrepMate. All rights reserved.
          </p>
        </div>
      </Container>
    </div>
  );
};
