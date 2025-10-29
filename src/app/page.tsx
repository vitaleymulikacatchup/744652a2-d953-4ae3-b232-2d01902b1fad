"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Trophy, Zap, Users, Target, Heart, MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Thunder FC"
          button={{
            text: "Join Team",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Thunder FC - Champions Rise Together"
          description="Experience the passion, power, and precision of professional football. Join our legacy of excellence on and off the field."
          tag="Season 2025"
          tagIcon={Award}
          buttons={[
            {
              text: "Join Our Team",
              href: "contact"
            },
            {
              text: "View Schedule",
              href: "about"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/4038911/pexels-photo-4038911.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Thunder FC team celebrating victory"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We are Thunder FC - a brotherhood built on dedication, skill, and unwavering team spirit that drives us to victory"
          buttons={[
            {
              text: "Our History",
              href: "about"
            },
            {
              text: "Meet Players",
              href: "team"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="What Makes Us Champions"
          description="Discover the core strengths that set Thunder FC apart from the competition"
          tag="Our Edge"
          tagIcon={Trophy}
          features={[
            {
              title: "Elite Training",
              description: "State-of-the-art facilities and world-class coaching staff dedicated to player development and peak performance",
              icon: Zap
            },
            {
              title: "Team Chemistry",
              description: "Unbreakable bonds forged through shared victories, challenges, and a common vision for excellence",
              icon: Users
            },
            {
              title: "Strategic Excellence",
              description: "Innovative tactics and game planning that adapts to any opponent and maximizes our competitive advantage",
              icon: Target
            },
            {
              title: "Community Pride",
              description: "Deep roots in our community with passionate fan support that energizes every match and training session",
              icon: Heart
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Team Says"
          description="Hear from players and fans about the Thunder FC experience"
          tag="Testimonials"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Marcus Rodriguez",
              role: "Team Captain",
              company: "Thunder FC",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/19799186/pexels-photo-19799186.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Sarah Williams",
              role: "Midfielder",
              company: "Thunder FC",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3621960/pexels-photo-3621960.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "David Chen",
              role: "Season Ticket Holder",
              company: "Thunder FC Fan",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/54308/man-fan-person-football-54308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "Lisa Thompson",
              role: "Youth Coach",
              company: "Thunder FC Academy",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5789418/pexels-photo-5789418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Everything You Need to Know About Thunder FC"
          sideDescription="Get answers to common questions about our team, tryouts, and fan experience"
          faqs={[
            {
              id: "1",
              title: "How can I try out for Thunder FC?",
              content: "We hold open tryouts twice a year - spring and fall. Visit our website or contact our coaching staff to register for upcoming tryout dates and requirements."
            },
            {
              id: "2",
              title: "Where can I buy season tickets?",
              content: "Season tickets are available through our official website and at the stadium box office. Early bird pricing is available for renewals and new season ticket holders."
            },
            {
              id: "3",
              title: "Does Thunder FC have youth programs?",
              content: "Yes! Thunder FC Academy offers programs for ages 6-18, including recreational leagues, competitive teams, and summer camps led by professional coaching staff."
            },
            {
              id: "4",
              title: "How can I become a sponsor or partner?",
              content: "We welcome community partnerships and sponsorship opportunities. Contact our business development team to discuss packages that align with your goals and our mission."
            }
          ]}
          textPosition="left"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Join Thunder FC"
          title="Ready to Be Part of Something Great?"
          description="Whether you're interested in trying out, becoming a fan, or partnering with us, we'd love to hear from you. Join the Thunder FC family today."
          tagIcon={Users}
          inputPlaceholder="Enter your email"
          buttonText="Get Started"
          termsText="By signing up, you agree to receive updates about Thunder FC events, tryouts, and special offers."
          imageSrc="https://images.pexels.com/photos/24818756/pexels-photo-24818756.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Thunder FC home stadium"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Team",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Players",
                  href: "team"
                },
                {
                  label: "Schedule",
                  href: "schedule"
                }
              ]
            },
            {
              title: "Fans",
              items: [
                {
                  label: "Tickets",
                  href: "tickets"
                },
                {
                  label: "Merchandise",
                  href: "shop"
                },
                {
                  label: "Fan Club",
                  href: "fanclub"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Tryouts",
                  href: "tryouts"
                },
                {
                  label: "Partnership",
                  href: "partnership"
                }
              ]
            }
          ]}
          copyrightText="© 2025 | Thunder FC"
        />
      </div>
    </ThemeProvider>
  );
}