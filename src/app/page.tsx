import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f2f0]">
      {/* Delivery Banner */}
      <div className="bg-[#f3f2f0] text-[#ae474d] text-center py-2 text-xs md:text-sm tracking-wide font-light">
        ISLANDWIDE DELIVERY AT $20, FREE DELIVERY FOR ORDERS ABOVE $80 (WITHIN CBD) | FOR ORDERS ABOVE $150, PLEASE ORDER 1 DAY IN ADVANCE.
      </div>

      {/* Header */}
      <header className="bg-white py-3 px-6 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <Link href="/">
          <Image
            src="https://ext.same-assets.com/1147374068/3255031914.png"
            alt="Sabar Menanti Logo"
            width={120}
            height={50}
            className="h-12 w-auto"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-[#525050] text-sm">
          <Link href="/" className="hover:text-[#ae474d] transition-colors">Home</Link>
          <Link href="/about-us" className="hover:text-[#ae474d] transition-colors">About Us</Link>
          <Link href="/reservations" className="hover:text-[#ae474d] transition-colors">Reservations</Link>
          <Link href="/menu" className="hover:text-[#ae474d] transition-colors">Online Menu</Link>
          <Link href="/reviews" className="hover:text-[#ae474d] transition-colors">Reviews</Link>
          <Link href="#" className="hover:text-[#ae474d] transition-colors">More</Link>
        </nav>
        <button className="flex items-center gap-2 text-sm text-[#525050] hover:text-[#ae474d]">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          Log In
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <Image
          src="https://ext.same-assets.com/1147374068/907913415.jpeg"
          alt="Kandahar Street"
          fill
          className="object-cover grayscale"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-[#525050]">
          <div className="bg-[#f3f2f0]/80 p-8 rounded">
            <Image
              src="https://ext.same-assets.com/1147374068/1369449378.png"
              alt="Sabar Menanti Nasi Padang"
              width={280}
              height={140}
              className="mx-auto mb-4"
            />
            <Image
              src="https://ext.same-assets.com/1147374068/1670723288.svg"
              alt="Decorative"
              width={150}
              height={20}
              className="mx-auto mb-4"
            />
            <p className="text-[#ba8d57] text-lg">Authentic Nasi Padang</p>
            <p className="text-[#ba8d57]">Since 1920s</p>
          </div>
          <div className="mt-8 text-[#525050]">
            <p className="text-sm mb-2">Discover More</p>
            <svg className="w-6 h-6 mx-auto animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        {/* WhatsApp Button */}
        <Link href="https://wa.me/+6593827274" className="fixed right-4 bottom-4 z-50">
          <Image
            src="https://ext.same-assets.com/1147374068/32725585.png"
            alt="WhatsApp"
            width={60}
            height={60}
            className="hover:scale-110 transition-transform"
          />
        </Link>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-6 md:px-20 bg-[#f3f2f0] relative">
        <Image
          src="https://ext.same-assets.com/1147374068/1721456098.png"
          alt="Decorative"
          width={100}
          height={200}
          className="absolute left-0 top-10 opacity-30"
        />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="script-font text-6xl text-[#d2aaad]/40 mb-[-20px]">Our Story</p>
            <h2 className="text-4xl md:text-5xl text-[#525050] mb-8">Our Story</h2>
          </div>
          <div>
            <p className="text-[#525050] leading-relaxed mb-6">
              Sabar Menanti is a well-loved Malay restaurant serving authentic Minangkabau (from West Sumatra, Indonesia) dishes. The restaurant is aptly named Sabar Menanti, for in English it means "wait patiently", which one has to do as the queue to get to the food in this restaurant is known to be very long. Sabar Menanti was opened in the nasi padang belt of the famous Kandahar Street in Kampong Glam over 57 years ago. Since then, the running of the restaurant has been passed on from its original owner from Sumatra, Haji Marlian, to his children. Branches of the restaurant sprang up around Kandahar Street.
            </p>
            <Link href="/about-us" className="inline-block bg-[#96908d] text-white px-8 py-3 text-sm hover:bg-[#ae474d] transition-colors">
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Our Menu Section */}
      <section className="py-16 bg-[#f3f2f0]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-0">
          <div className="relative h-[400px]">
            <Image
              src="https://ext.same-assets.com/1147374068/4042701014.jpeg"
              alt="Nasi Padang Menu"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-12 bg-[#f3f2f0]">
            <Image
              src="https://ext.same-assets.com/1147374068/3027474355.png"
              alt="Decorative"
              width={80}
              height={160}
              className="absolute right-0 opacity-30 hidden md:block"
            />
            <h2 className="text-4xl md:text-5xl text-[#525050] mb-6">Our Menu</h2>
            <p className="text-[#525050] leading-relaxed mb-6">
              Discover our all authentic dishes with the freshest ingredients and boldest flavours. Coming from the kitchens and recipes of our mothers and grandmothers, we bring to you the finest renditions of heritage delicacies from generations to generations.
            </p>
            <Link href="/menu" className="inline-block bg-[#96908d] text-white px-8 py-3 text-sm hover:bg-[#ae474d] transition-colors w-fit">
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* Our Reviews Section */}
      <section className="py-20 px-6 bg-[#f3f2f0] relative">
        <Image
          src="https://ext.same-assets.com/1147374068/1513416105.png"
          alt="Decorative"
          width={80}
          height={160}
          className="absolute right-0 top-10 opacity-30"
        />
        <div className="max-w-4xl mx-auto text-center">
          <p className="script-font text-6xl text-[#d2aaad]/40 mb-[-20px]">Reviews</p>
          <h2 className="text-4xl md:text-5xl text-[#525050] mb-12">Our Reviews</h2>

          <div className="flex items-center justify-center gap-8">
            <button className="text-[#525050] hover:text-[#ae474d] text-2xl">&lt;</button>
            <div className="max-w-2xl">
              <Image
                src="https://ext.same-assets.com/1147374068/4085986355.svg"
                alt="Quote"
                width={40}
                height={40}
                className="mx-auto mb-6"
              />
              <p className="text-[#525050] italic text-lg leading-relaxed mb-6">
                "Food is awesome, good variety for full meal, or quick snack. Convenient parking just outside the shop. Good for quiet breakfast, before stepping into the daily storm called the office. Or life."
              </p>
              <p className="text-[#ba8d57] font-semibold">heiril osman</p>
            </div>
            <button className="text-[#525050] hover:text-[#ae474d] text-2xl">&gt;</button>
          </div>
        </div>
      </section>

      {/* Pattern Border */}
      <div className="h-10 bg-repeat-x" style={{backgroundImage: "url('https://ext.same-assets.com/1147374068/590898688.svg')", backgroundSize: "auto 100%"}} />

      {/* Featured Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl text-[#525050] mb-12">Featured</h2>
          <div className="flex flex-wrap items-center justify-center gap-12">
            <Image src="https://ext.same-assets.com/1147374068/537300692.jpeg" alt="CNA Forbes Tripadvisor" width={600} height={80} className="h-16 w-auto" />
          </div>
        </div>
      </section>

      {/* Pattern Border */}
      <div className="h-10 bg-repeat-x" style={{backgroundImage: "url('https://ext.same-assets.com/1147374068/590898688.svg')", backgroundSize: "auto 100%"}} />

      {/* Contact Section */}
      <section className="py-20 px-6 bg-[#f3f2f0] relative">
        <Image
          src="https://ext.same-assets.com/1147374068/1721456098.png"
          alt="Decorative"
          width={100}
          height={200}
          className="absolute left-0 top-10 opacity-30"
        />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="script-font text-5xl text-[#d2aaad]/40 mb-[-15px]">Get In Touch</p>
            <h2 className="text-4xl text-[#525050] mb-8">Get In Touch</h2>

            <div className="space-y-6 text-[#525050]">
              <div>
                <h3 className="font-semibold mb-1">Operating Hour</h3>
                <p>Tuesday - Sunday... 6:00am - 4:30pm</p>
                <p>Monday... Closed</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p>737 North Bridge Road Singapore,</p>
                <p>Singapore</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Call Us</h3>
                <p>+65 6291 0109</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl text-[#525050] mb-8">Order Enquiries</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#525050] mb-1">First Name</label>
                  <input type="text" className="w-full border-b border-[#525050] bg-transparent py-2 focus:outline-none focus:border-[#ae474d]" />
                </div>
                <div>
                  <label className="block text-sm text-[#525050] mb-1">Last Name</label>
                  <input type="text" className="w-full border-b border-[#525050] bg-transparent py-2 focus:outline-none focus:border-[#ae474d]" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#525050] mb-1">Email *</label>
                <input type="email" className="w-full border-b border-[#525050] bg-transparent py-2 focus:outline-none focus:border-[#ae474d]" required />
              </div>
              <div>
                <label className="block text-sm text-[#525050] mb-1">Write a message</label>
                <textarea className="w-full border-b border-[#525050] bg-transparent py-2 focus:outline-none focus:border-[#ae474d] resize-none" rows={3} />
              </div>
              <button type="submit" className="bg-[#96908d] text-white px-8 py-3 text-sm hover:bg-[#ae474d] transition-colors mt-4">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3d3d3d] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-bold mb-6 text-sm tracking-wider">QUICK LINKS</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link href="/menu" className="hover:text-white">Order</Link></li>
              <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/find-us" className="hover:text-white">Find Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-6 text-sm tracking-wider">ACCOUNT</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/login" className="hover:text-white">Login / Register</Link></li>
              <li><Link href="/account" className="hover:text-white">Account</Link></li>
              <li><Link href="/cart" className="hover:text-white">My Cart</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">T&C</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="mb-6">
              <h3 className="font-bold mb-2 text-sm">Location:</h3>
              <p className="text-sm text-gray-300">737 North Bridge Road</p>
              <p className="text-sm text-gray-300">Singapore 198705</p>
            </div>
            <div className="mb-6">
              <h3 className="font-bold mb-2 text-sm">Operating Hours:</h3>
              <p className="text-sm text-gray-300">Tue - Sun : 7:00am - 5:00pm</p>
              <p className="text-sm text-gray-300">Mon : Closed</p>
            </div>
            <div className="flex gap-4">
              <Link href="https://www.facebook.com/sabarmenantinasipadang" className="hover:opacity-70">
                <Image src="https://ext.same-assets.com/1147374068/1494589493.png" alt="Facebook" width={24} height={24} />
              </Link>
              <Link href="https://www.instagram.com/sabarmenantisg" className="hover:opacity-70">
                <Image src="https://ext.same-assets.com/1147374068/3333393324.png" alt="Instagram" width={24} height={24} />
              </Link>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-600 text-center text-sm text-gray-400">
          <p>© 2023 Sabar Menanti Nasi Padang. All Rights Reserved.</p>
          <p className="mt-2">E-commerce Web Design by Firstcom Solutions</p>
        </div>
      </footer>
    </main>
  );
}
