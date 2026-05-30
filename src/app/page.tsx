"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Activity, Award, Briefcase, CalendarDays, GraduationCap, Layout, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Classes",
          id: "#classes",
        },
        {
          name: "Membership",
          id: "#pricing",
        },
        {
          name: "FAQs",
          id: "#faqs",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="TU Sport"
      button={{
        text: "Join Now",
        href: "#pricing",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "radial-gradient",
      }}
      logoText="TU Sport"
      description="Join Berlins premier university gym where cuttingedge equipment meets vibrant community From strength training to group classes, find your fitness momentum today"
      buttons={[
        {
          text: "Explore Membership Plans",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-fit-women-running-together_23-2149386048.jpg"
      imageAlt="Students exercising in a modern university gym"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Your Fitness Journey Starts Here"
      description="TU Sport is more than just a gym; it's a community dedicated to your well-being. Our state-of-the-art facility provides everything you need to achieve your fitness goals."
      subdescription="Experience a supportive environment designed for both seasoned athletes and beginners. We believe in holistic fitness that integrates seamlessly with your academic and professional life."
      icon={Activity}
      imageSrc="http://img.b2bpic.net/free-photo/blurred-training-zone_1203-369.jpg"
      imageAlt="Spacious interior of a modern gym with various equipment"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Strength Training Zone",
          subtitle: "Equipped with free weights, machines, and racks for all levels.",
          category: "Equipment",
          value: "Advanced",
        },
        {
          id: "f2",
          title: "Cardio & Endurance Area",
          subtitle: "Treadmills, ellipticals, bikes, and more with integrated screens.",
          category: "Equipment",
          value: "Extensive",
        },
        {
          id: "f3",
          title: "Group Fitness Studios",
          subtitle: "Yoga, Pilates, HIIT, Dance, and Spinning classes for all interests.",
          category: "Classes",
          value: "Varied",
        },
        {
          id: "f4",
          title: "Personal Training",
          subtitle: "Expert coaches to guide you with personalized workout plans.",
          category: "Services",
          value: "Tailored",
        },
      ]}
      title="Cutting-Edge Facilities & Diverse Classes"
      description="From strength training to cardio, and dynamic group sessions, TU Sport offers a wide range of options to keep your workouts engaging and effective."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "2500+",
          title: "Active Members",
          description: "TU students and staff staying fit.",
          icon: Users,
        },
        {
          id: "m2",
          value: "50+",
          title: "Weekly Classes",
          description: "Diverse options for every fitness level.",
          icon: CalendarDays,
        },
        {
          id: "m3",
          value: "2000sqm",
          title: "Facility Size",
          description: "Spacious areas for all your workouts.",
          icon: Layout,
        },
      ]}
      title="Our Impact at a Glance"
      description="Discover the numbers that reflect our commitment to the TU Berlin community's health and wellness."
    />
  </div>

  <div id="classes" data-section="classes">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Morning Yoga Flow",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/mixed-group-young-people-doing-yoga-class_171337-13826.jpg",
          imageAlt: "People doing yoga in a bright studio",
          rating: 5,
        },
        {
          id: "p2",
          name: "HIIT Blast",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/fitness-girl-stretching_23-2148017356.jpg",
          imageAlt: "Person performing high-intensity interval training",
          rating: 5,
        },
        {
          id: "p3",
          name: "Spin & Burn",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/people-doing-indoor-cycling_23-2149270223.jpg",
          imageAlt: "Group spinning class in action",
          rating: 4,
        },
        {
          id: "p4",
          name: "Strength & Core",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-holding-dumbbells_23-2148861028.jpg",
          imageAlt: "Personal trainer assisting with strength training",
          rating: 5,
        },
        {
          id: "p5",
          name: "Aqua Fitness",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-modern-indoor-swimming-pool_23-2148326871.jpg",
          imageAlt: "People doing aqua fitness in a pool",
          rating: 4,
        },
        {
          id: "p6",
          name: "Zumba Dance Party",
          price: "Included",
          imageSrc: "http://img.b2bpic.net/free-photo/people-taking-part-dance-therapy-class_23-2149346544.jpg",
          imageAlt: "Group of people dancing in a Zumba class",
          rating: 5,
        },
      ]}
      title="Popular Classes & Training Programs"
      description="Find your rhythm with our diverse class offerings, from high-intensity interval training to calming yoga sessions. There's a class for every fitness level and interest."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "student-flex",
          badge: "Student Special",
          badgeIcon: GraduationCap,
          price: "€25/month",
          subtitle: "Access for enrolled students",
          features: [
            "Unlimited gym access",
            "Access to all group classes",
            "Personal training session (1x/year)",
            "Student community events",
          ],
        },
        {
          id: "staff-premium",
          badge: "Staff Favorite",
          badgeIcon: Briefcase,
          price: "€35/month",
          subtitle: "Dedicated for TU Berlin employees",
          features: [
            "Unlimited gym access",
            "Access to all group classes",
            "Personal training session (2x/year)",
            "Locker & towel service",
            "Flexible cancellation",
          ],
        },
        {
          id: "alumni-pro",
          badge: "Alumni Perks",
          badgeIcon: Award,
          price: "€45/month",
          subtitle: "Exclusive for TU Berlin alumni",
          features: [
            "Unlimited gym access",
            "Access to all group classes",
            "Personal training session (4x/year)",
            "Guest passes (2x/year)",
            "Premium locker",
          ],
        },
      ]}
      title="Flexible Membership Options"
      description="Choose the plan that fits your lifestyle. Enjoy unlimited access, exclusive classes, and personalized support designed for TU Berlin students and staff."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Müller",
          role: "M.Sc. Student",
          company: "TU Berlin",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-outdoors_23-2148948555.jpg",
        },
        {
          id: "t2",
          name: "Dr. Ben Keller",
          role: "Associate Professor",
          company: "TU Berlin",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-men-having-conversation-dressing-room_329181-13228.jpg",
        },
        {
          id: "t3",
          name: "Lena Schmidt",
          role: "B.A. Student",
          company: "TU Berlin",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-working-out-gym-bodybuilding_23-2149552315.jpg",
        },
        {
          id: "t4",
          name: "Markus Weber",
          role: "Research Assistant",
          company: "TU Berlin",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/sweaty-sportswoman-feeling-tired-after-workout-relaxing-gym-s-dressing-room-thinking-something_637285-807.jpg",
        },
        {
          id: "t5",
          name: "Anna Becker",
          role: "Ph.D. Candidate",
          company: "TU Berlin",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiling-curly-fitness-woman-listening-music_171337-9082.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "95%",
          label: "Satisfaction Rate",
        },
        {
          value: "4.9/5",
          label: "Class Rating",
        },
        {
          value: "100%",
          label: "Inclusive",
        },
      ]}
      title="What Our Community Says"
      description="Hear directly from TU Berlin students and staff about their experiences and achievements at TU Sport."
    />
  </div>

  <div id="faqs" data-section="faqs">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "Who can become a member of TU Sport?",
          content: "Membership is open to all enrolled students and staff of TU Berlin, as well as alumni.",
        },
        {
          id: "faq2",
          title: "What types of classes are offered?",
          content: "We offer a diverse range of classes including Yoga, Pilates, HIIT, Spinning, Aqua Fitness, Zumba, and various strength training sessions.",
        },
        {
          id: "faq3",
          title: "Are there personal trainers available?",
          content: "Yes, we have certified personal trainers who can provide customized workout plans and one-on-one sessions. Check our 'Services' section for details.",
        },
        {
          id: "faq4",
          title: "What are the gym operating hours?",
          content: "Our facility is open from 6:00 AM to 10:00 PM on weekdays, and 8:00 AM to 8:00 PM on weekends. Holiday hours may vary.",
        },
        {
          id: "faq5",
          title: "How can I sign up for a membership?",
          content: "You can sign up online through our website's 'Membership' section or visit our front desk during operating hours to speak with a staff member.",
        },
      ]}
      sideTitle="Your Questions Answered"
      sideDescription="Find quick answers to common questions about TU Sport memberships, facilities, and classes."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Have questions about memberships, classes, or facilities? Our team is here to help you get started on your fitness journey."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "subject",
          type: "text",
          placeholder: "Subject",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/women-gym-talking_23-2148503086.jpg"
      imageAlt="Friendly gym staff smiling at the reception desk"
      mediaAnimation="slide-up"
      mediaPosition="left"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/chisinau-arena-twilight-moldova_1268-15928.jpg"
      imageAlt="Modern university gym exterior at night"
      logoText="TU Sport"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Classes",
              href: "#classes",
            },
            {
              label: "Membership",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQs",
              href: "#faqs",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "LinkedIn",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 TU Sport. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
