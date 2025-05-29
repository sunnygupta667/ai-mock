"use client";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Phone,
  PencilLine,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setIsSent(false);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setIsSent(true);
          setLoading(false);
          formRef.current?.reset();
          setTimeout(() => setIsSent(false), 5000);
        },
        (error) => {
          console.error("FAILED:", error);
          setLoading(false);
        }
      );
  };

  return (
    <section className="min-h-screen flex items-center justify-center  px-6  py-16">
      <Card className=" w-full max-w-4xl grid md:grid-cols-2 border-2 border-gray-500 overflow-hidden rounded-lg shadow-xl">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="h-full hidden md:block"
        >
          <img
            src="https://images.pexels.com/photos/7709287/pexels-photo-7709287.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Contact illustration"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Form Section */}
        <CardContent className="p-8 md:p-10 bg-white dark:bg-gray-900">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6"
          >
            Get in <span className="text-blue-600">Touch</span>
          </motion.h2>

          <AnimatePresence>
            {isSent && (
              <motion.div
                className="flex items-center gap-2 mb-4 text-green-700 bg-green-100 px-4 py-2 rounded-md border border-green-300 dark:bg-green-800 dark:text-green-100"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <CheckCircle className="w-5 h-5" />
                Message sent successfully!
              </motion.div>
            )}
          </AnimatePresence>

          <form ref={formRef} onSubmit={sendEmail} className="grid gap-4">
            <div className="grid gap-1">
              <label htmlFor="user_name" className="text-sm font-medium">Name</label>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-blue-500" />
                <Input name="user_name" id="user_name" placeholder="Your Name" required />
              </div>
            </div>

            <div className="grid gap-1">
              <label htmlFor="user_email" className="text-sm font-medium">Email</label>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <Input type="email" name="user_email" id="user_email" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="grid gap-1">
              <label htmlFor="user_phone" className="text-sm font-medium">Phone</label>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500" />
                <Input type="tel" name="user_phone" id="user_phone" placeholder="+91 9876543210" />
              </div>
            </div>

            <div className="grid gap-1">
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <div className="flex items-center gap-2">
                <PencilLine className="w-4 h-4 text-blue-500" />
                <Input name="subject" id="subject" placeholder="Subject of your message" />
              </div>
            </div>

            <div className="grid gap-1">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <div className="relative">
                <MessageSquare className="absolute top-3 left-3 text-blue-500 w-4 h-4" />
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  className="pl-10"
                />
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type="submit"
                disabled={loading}
                className="w-full gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}