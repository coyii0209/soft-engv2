"use client";

import Image from "next/image";
import styles from "./page.module.css";
import heroStyles from "./hero.module.css";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Home() {
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    if (location.trim()) {
      alert(`Searching for food in: ${location}`);
      // Here you would typically redirect to a search results page or trigger an API call
    } else {
      alert("Please enter a location.");
    }
  };

  return (
    <div>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>SwiftBite</div>
          <nav className={styles.nav}>
            <Link href="/login" className={styles.navLink}>
              Login
            </Link>
            <Link href="/signup" className={styles.navLink}>
              Signup
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.mainContent}>
        <section className={heroStyles.hero}>
          <h1>Your Food, Delivered Swiftly.</h1>
          <div className={heroStyles.searchBar}>
            <input
              type="text"
              placeholder="Enter your location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button onClick={handleSearch}>
              <Image
                src="/globe.svg"
                alt="Search Icon"
                width={20}
                height={20}
              />
              Search
            </button>
          </div>
        </section>

        <motion.section
          className={styles.greeting}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Good Afternoon!</h2>
        </motion.section>

        <motion.section
          className={styles.promotions}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Promotions</h3>
          <div className={styles.promoGrid}>
            <div className={styles.promoCard}>
              <Image
                src="/images/promo1.jpg"
                alt="Promotion 1"
                width={300}
                height={150}
              />
              <h4>Delicious Deals</h4>
              <p>Get 20% off your first order!</p>
              <Link href="/drive" className={styles.promoButton}>Order Now</Link>
            </div>
            <div className={styles.promoCard}>
              <Image
                src="/images/promo2.jpg"
                alt="Promotion 2"
                width={300}
                height={150}
              />
              <h4>Free Delivery</h4>
              <p>On orders over $25</p>
              <Link href="/drive" className={styles.promoButton}>Learn More</Link>
            </div>
          </div>
        </motion.section>

        <motion.section
          className={styles.categories}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3>Categories</h3>
          <div className={styles.categoryGrid}>
            <div className={styles.categoryCard}>
              <Image
                src="/images/category_fastfood.jpg"
                alt="Fast Food"
                width={100}
                height={100}
              />
              <p>Fast Food</p>
            </div>
            <div className={styles.categoryCard}>
              <Image
                src="/images/category_desserts.jpg"
                alt="Desserts"
                width={100}
                height={100}
              />
              <p>Desserts</p>
            </div>
            <div className={styles.categoryCard}>
              <Image
                src="/images/category_healthy.jpg"
                alt="Healthy"
                width={100}
                height={100}
              />
              <p>Healthy</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          className={styles.aboutUs}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3>About SwiftBite</h3>
          <div className={styles.aboutContent}>
            <Image
              src="/images/promo1.jpg"
              alt="About Us Image"
              width={400}
              height={250}
              className={styles.aboutImage}
            />
            <div className={styles.aboutText}>
              <p>
                SwiftBite is your go-to food delivery service, bringing your
                favorite meals right to your doorstep with speed and convenience.
                We partner with the best local restaurants to offer a wide variety
                of cuisines.
              </p>
              <Link href="/about" className={styles.primaryButton}>
                Learn More
              </Link>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <Link href="/help">Help</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms and Conditions</Link>
          <div className={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={24} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={24} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={24} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
