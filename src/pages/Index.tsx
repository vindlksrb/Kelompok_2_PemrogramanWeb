import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

// Import menu images
import nasiGorengImg from "@/assets/menu-nasi-goreng.jpg";
import rendangImg from "@/assets/menu-rendang.jpg";
import sateImg from "@/assets/menu-sate.jpg";
import gadoGadoImg from "@/assets/menu-gado-gado.jpg";
import sotoImg from "@/assets/menu-soto.jpg";
import esTehImg from "@/assets/menu-es-teh.jpg";

const Index = () => {
  const menuItems = [
    {
      image: nasiGorengImg,
      title: "Nasi Goreng Spesial",
      description: "Nasi goreng dengan bumbu rempah khas, telur mata sapi, dan acar",
      price: "Rp 35.000",
    },
    {
      image: rendangImg,
      title: "Rendang Daging",
      description: "Daging sapi empuk dengan bumbu rendang khas Padang",
      price: "Rp 55.000",
    },
    {
      image: sateImg,
      title: "Sate Ayam",
      description: "Sate ayam bakar dengan bumbu kacang dan lontong",
      price: "Rp 40.000",
    },
    {
      image: gadoGadoImg,
      title: "Gado-Gado",
      description: "Sayuran segar dengan bumbu kacang, tahu, tempe, dan telur",
      price: "Rp 30.000",
    },
    {
      image: sotoImg,
      title: "Soto Ayam",
      description: "Sup ayam kuning dengan soun, telur rebus, dan pelengkap",
      price: "Rp 32.000",
    },
    {
      image: esTehImg,
      title: "Es Teh Manis",
      description: "Teh manis dingin segar untuk menemani santap Anda",
      price: "Rp 8.000",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Menu Pilihan Kami
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Berbagai hidangan tradisional Indonesia yang autentik dan lezat
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <MenuCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Tentang Kami
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Restoran Remboelan adalah rumah makan yang menghadirkan cita rasa autentik masakan Indonesia
                dengan suasana tradisional yang hangat dan nyaman. Kami berkomitmen untuk menyajikan hidangan
                berkualitas dengan bahan-bahan pilihan dan resep turun-temurun.
              </p>
              <p>
                Sejak didirikan, kami telah melayani ribuan pelanggan yang mencari pengalaman kuliner Indonesia
                yang tak terlupakan. Setiap hidangan kami dibuat dengan penuh cinta dan perhatian terhadap detail.
              </p>
              <div className="pt-8">
                <Button variant="hero" size="lg">
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
              Hubungi Kami
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Alamat</h3>
                    <p className="text-muted-foreground">
                      Jl. Remboelan No. 123<br />
                      Jakarta Selatan, 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Telepon</h3>
                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">info@remboelan.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Jam Buka</h3>
                    <p className="text-muted-foreground">
                      Senin - Minggu<br />
                      10:00 - 22:00 WIB
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">Kirim Pesan</h3>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Anda"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Pesan Anda"
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    />
                  </div>
                  <Button variant="hero" size="lg" className="w-full">
                    Kirim Pesan
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">Restoran Remboelan</p>
          <p className="text-sm opacity-80">© 2025 Restoran Remboelan. Semua hak dilindungi.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
