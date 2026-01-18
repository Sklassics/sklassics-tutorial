import { useState } from 'react';
import { Facebook, Instagram, MapPin, Phone, Mail, Send, MessageCircle,  CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '7-1-414/1, Sri Swarupam Apts,\nAmeerpet, Hyderabad - 500016',
      gradient: 'from-cyan to-teal',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 9392732341',
      gradient: 'from-teal to-cyan',
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'info@sklassics.com',
      gradient: 'from-purple to-pink',
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: MessageCircle, href: '#', label: 'WhatsApp', color: 'hover:bg-green-500' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-500' },
  ];

  return (
    <section id="contact" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 dot-pattern opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-cyan text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4" />
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-foreground mb-6">
            Let's Start a
            <span className="text-gradient-cyan"> Conversation</span>
          </h2>
          <p className="text-primary-foreground/60 text-lg">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="flex justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              className={`w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-primary-foreground/60 transition-all duration-300 ${social.color} hover:text-primary-foreground hover:scale-110`}
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <social.icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact cards */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="group glass-card rounded-2xl p-6 card-hover border border-primary-foreground/5 hover:border-cyan/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <info.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-foreground mb-2 font-display">{info.title}</h4>
                    <p className="text-primary-foreground/60 whitespace-pre-line leading-relaxed">{info.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Map or decorative element */}
            <motion.div
              className="glass-card rounded-2xl p-6 border border-primary-foreground/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="aspect-video rounded-xl bg-gradient-to-br from-cyan/10 to-teal/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-30" />
                <div className="text-center relative z-10">
                  <MapPin className="w-12 h-12 text-cyan mx-auto mb-3" />
                  <p className="text-primary-foreground font-medium">Hyderabad, India</p>
                  <p className="text-primary-foreground/40 text-sm">Available 24/7 Online</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-3xl p-8 md:p-10 border border-primary-foreground/5 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-cyan/20 to-teal/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                {/* Form header */}
                <div className="flex items-center gap-3 mb-8">
                  {/* <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan to-teal flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-secondary" />
                  </div> */}
                  <div>
                    <h3 className="text-2xl font-bold text-primary-foreground font-display">Send a Message</h3>
                    <p className="text-primary-foreground/40 text-sm">We'll get back to you within 24 hours</p>
                  </div>
                </div>

                <form className="space-y-6">
                  {/* Name and Phone row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-primary-foreground/60 text-sm font-medium">Full Name</label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-primary-foreground/5 border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 rounded-xl h-12 focus:border-cyan/50 focus:ring-cyan/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-primary-foreground/60 text-sm font-medium">Phone Number</label>
                      <Input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-primary-foreground/5 border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 rounded-xl h-12 focus:border-cyan/50 focus:ring-cyan/20"
                      />
                    </div>
                  </div>

                  {/* Email and Role row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-primary-foreground/60 text-sm font-medium">Email Address</label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-primary-foreground/5 border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 rounded-xl h-12 focus:border-cyan/50 focus:ring-cyan/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-primary-foreground/60 text-sm font-medium">I am a</label>
                      <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                        <SelectTrigger className="bg-primary-foreground/5 border-primary-foreground/10 text-primary-foreground rounded-xl h-12 focus:border-cyan/50 focus:ring-cyan/20">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent className="bg-secondary border-primary-foreground/10">
                          <SelectItem value="student" className="text-primary-foreground">Student</SelectItem>
                          <SelectItem value="parent" className="text-primary-foreground">Parent</SelectItem>
                          <SelectItem value="tutor" className="text-primary-foreground">Tutor</SelectItem>
                          <SelectItem value="institution" className="text-primary-foreground">Institution</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-primary-foreground/60 text-sm font-medium">Your Message</label>
                    <Textarea
                      placeholder="Tell us about your learning goals or any questions you have..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-primary-foreground/5 border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 rounded-xl min-h-[140px] focus:border-cyan/50 focus:ring-cyan/20 resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-cyan to-teal text-secondary font-semibold rounded-xl h-14 text-lg btn-glow group"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  {/* Trust indicators */}
                  <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
                    {['Fast Response', 'Secure Data', 'Free Consultation'].map((item, index) => (
                      <div key={item} className="flex items-center gap-2 text-primary-foreground/40 text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
