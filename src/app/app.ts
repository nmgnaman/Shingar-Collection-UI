import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // ── Shop Details (update these with real values) ────────────────────────
  shopName    = 'Shingar Collection';
  tagline     = 'Elegance Redefined, Traditions Celebrated';
  ownerName   = 'Priya Sharma';          // TODO: update
  phone       = '+91 98765 43210';       // TODO: update
  altPhone    = '+91 91234 56789';       // TODO: update
  email       = 'info@shingarcollection.in'; // TODO: update
  address     = '12, Lajpat Nagar Market, New Delhi – 110024'; // TODO: update
  mapLink     = '#';                     // TODO: update with Google Maps URL
  estYear     = 2005;                    // TODO: update
  openDays    = 'Monday – Saturday';
  openHours   = '10:00 AM – 8:00 PM';
  closedDays  = 'Closed on Sundays & Public Holidays';

  // ── Nav State ────────────────────────────────────────────────────────────
  navScrolled = signal(false);
  mobileMenuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.navScrolled.set(window.scrollY > 60);
  }

  toggleMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }

  // ── Features ─────────────────────────────────────────────────────────────
  features = [
    {
      icon: 'fa-gem',
      title: 'Authentic Collection',
      desc: 'Curated pieces sourced directly from skilled artisans across Rajasthan, Gujarat & Jaipur.'
    },
    {
      icon: 'fa-star',
      title: 'Premium Quality',
      desc: 'Every product undergoes strict quality checks to ensure lasting beauty and durability.'
    },
    {
      icon: 'fa-heart',
      title: 'Bridal Expertise',
      desc: 'Specialized bridal packages with personal styling sessions for your most special day.'
    },
    {
      icon: 'fa-tags',
      title: 'Best Value',
      desc: 'Competitive pricing with exclusive offers for loyal customers and festive seasons.'
    },
  ];

  // ── Categories ───────────────────────────────────────────────────────────
  categories = [
    { icon: 'fa-ring',         label: 'Jewellery',        color: '#7B1C1C', bg: '#FDECEA' },
    { icon: 'fa-mitten',       label: 'Ethnic Wear',      color: '#6A4C1E', bg: '#FEF3E2' },
    { icon: 'fa-crown',        label: 'Bridal Collection', color: '#8E2070', bg: '#FCE8F6' },
    { icon: 'fa-spa',          label: 'Accessories',       color: '#1A6B4A', bg: '#E8F7F0' },
    { icon: 'fa-gift',         label: 'Gift Sets',         color: '#1B4F72', bg: '#E8F4FD' },
    { icon: 'fa-palette',      label: 'Mehndi & Decor',   color: '#784212', bg: '#FDF2E9' },
  ];

  // ── Testimonials ─────────────────────────────────────────────────────────
  testimonials = [
    {
      name: 'Anjali Verma',
      role: 'Bride, Wedding 2024',
      quote: 'My bridal lehenga and jewellery were absolutely stunning. The team at Shingar Collection made my wedding day unforgettable!',
      stars: 5
    },
    {
      name: 'Rekha Mehta',
      role: 'Regular Customer',
      quote: 'I have been shopping here for over 8 years. The quality is unmatched and the owner is so helpful with styling advice.',
      stars: 5
    },
    {
      name: 'Sunita Agarwal',
      role: 'Festival Shopper',
      quote: 'Got the most beautiful Diwali collection. The Kundan jewellery set was exactly what I had been looking for.',
      stars: 5
    }
  ];

  stars(count: number): number[] {
    return Array(count).fill(0);
  }
}
