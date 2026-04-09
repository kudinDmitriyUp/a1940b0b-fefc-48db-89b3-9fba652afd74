"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lilu"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Flowers that speak from the heart"
      description="Lilu Flowers brings beauty into your everyday life with hand-curated, sustainable arrangements for every occasion."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=1",
          imageAlt: "Flowers",
        },
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=2",
          imageAlt: "Flowers",
        },
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=3",
          imageAlt: "Flowers",
        },
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=4",
          imageAlt: "Flowers",
        },
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=5",
          imageAlt: "Flowers",
        },
        {
          imageSrc: "https://pixabay.com/get/g95126934c3e7c9d740de74a92a504ca04aca6c2e1c4989241fd5450ef26a775dd031ad33769d1fdbb4aa879b07f5d27c1dbcdd6a4f77d5b847f5df4f867fb2bb_1280.jpg?_wi=6",
          imageAlt: "Flowers",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Curating nature's finest beauty"
      description="At Lilu, we believe flowers are a language of love. Since 2015, we've sourced only the freshest stems to create designs that leave a lasting impression."
      metrics={[
        {
          value: "10k+",
          title: "Bouquets Delivered",
        },
        {
          value: "50+",
          title: "Fresh Daily Stems",
        },
        {
          value: "100%",
          title: "Satisfaction Guarantee",
        },
      ]}
      imageSrc="https://pixabay.com/get/g097a1476950ffad0bedeec643b2c47fbd9dbdfbe5658e5109e5c627bf029a4785ab72b862af23f79c78fb4d6092240abf052a403320c0f45169d78b7a52b0ee7_1280.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Spring Joy",
          price: "$45",
          variant: "Standard",
          imageSrc: "https://pixabay.com/get/g2074c5051a5ccb95837a9f06b559b12214480a992835e43f236615c8c87996ccc1925148df722c7f21a65f7d6e9189e972123a69011115bf4c4fb2c8a9aeab33_1280.jpg",
        },
        {
          id: "p2",
          name: "Golden Meadow",
          price: "$55",
          variant: "Premium",
          imageSrc: "https://pixabay.com/get/gd48ba62e705d6e680aebf8580af04cbde93c72ef54c2820e748d3805af9a391b82ee831132840560c850725f6d5e5424610052c327d14238ea0b2d244c766f39_1280.jpg",
        },
        {
          id: "p3",
          name: "Midnight Lilies",
          price: "$65",
          variant: "Deluxe",
          imageSrc: "https://pixabay.com/get/g378b8b593a85bd22b62dba71f153944b7a56349bda0fb73745002ddaca82b2e7d83962183a73ec71a1aa62cb6bee2d780ce835247a77ee8a9cf79a682ff19813_1280.jpg",
        },
        {
          id: "p4",
          name: "Pastel Dream",
          price: "$50",
          variant: "Standard",
          imageSrc: "https://pixabay.com/get/g8094fbec253a12cdc448c982cc0353224b10704e74bd9a6fca3e7c04c620af8bd0d9f0be51df9c8d88c5cb9ce2abeff54f0a1a3a5ff38f5e76ec80f28de5d213_1280.jpg",
        },
        {
          id: "p5",
          name: "Summer Glow",
          price: "$60",
          variant: "Premium",
          imageSrc: "https://pixabay.com/get/gc4c5af5dfdb34c0e24a947ea8af9d0b522c672458750f4752070f221cbe37d45c841fdaba4532949cc4297e87cbf7e7e43287cfef256bbb064ffefbf27f856e4_1280.jpg",
        },
        {
          id: "p6",
          name: "Classic Roses",
          price: "$40",
          variant: "Standard",
          imageSrc: "https://pixabay.com/get/gcf2d7f65d93d76730e7ebaac8892fe9b9b113748f2ffee2aac2016c946a136923b19ecb23205bac0ea905d008f9e8a61b46b9739a93ad239102b18b82aa919da_1280.jpg",
        },
      ]}
      title="Fresh arrivals"
      description="Discover our latest seasonal arrangements, designed to brighten your home or surprise someone special."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Lilu Flowers saved the day with the most beautiful anniversary bouquet I've ever seen! Truly the best in town."
      rating={5}
      author="Sarah M."
      avatars={[
        {
          src: "https://pixabay.com/get/g7a9ea661b617f2de4d7e0260b472398f1e3fdf72947f78d465a35b8c63f8b69f8b9c5116224859be733fef7e07065ac8bd7b23f1ebe47f96c468fffb169b217a_1280.jpg",
          alt: "Client",
        },
        {
          src: "https://pixabay.com/get/gc403ec4d406e706ab4effaf64518215dd60f23087522297008f5b6867c1752d14955f44e4e69ed28778b1862f5b72382f3e97f534ec8778b6affe7c031ec10b1_1280.jpg",
          alt: "Client",
        },
        {
          src: "https://pixabay.com/get/gcde9dc6a757b7b1c20fb488b19f0c579a40141bcb0c257e49a3a09ce43a7382e7c7fe591c2b653566301d5083e38003b54a678397c502b42b3daa2b85292d3ee_1280.jpg",
          alt: "Client",
        },
        {
          src: "https://pixabay.com/get/g62dc723aa42243db9500d37f3f1f93b75b4efe6ccf468d45642ad72e4542da7db8889d53cd3aa734e60faf3f6c93f02e036852c7e65cc0e6eae41d70adf85418_1280.jpg",
          alt: "Client",
        },
        {
          src: "https://pixabay.com/get/g1c6117f7b6468f5a4d068514185c9c7f9f5689dce7d5b069837eb86fd61067fb0cc542fe351b6def0b4514865ef7b1cb81c054b785a6333e3138c4f1b7c970b8_1280.jpg",
          alt: "Client",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Need a custom arrangement?"
      description="Have questions about wholesale, events, or custom floral designs? We're here to help."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@liluflowers.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Shop",
              href: "#products",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Lilu Flowers"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
