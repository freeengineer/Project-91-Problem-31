import Image from "next/image";
import { createContext, useContext, useState } from "react";

// Aşağıdaki Hero bileşeni, promosyon mesajı içeren tam ekran kahraman bölümü oluşturmaktadır.
// Ancak şu anda useContext ile veri çekmeye çalışıyor ama ilgili Context henüz tanımlı değil.
// Amacınız Context API kullanarak bileşeni işlevsel hale getirmek ve Tailwind CSS ile daha gelişmiş tasarımlar eklemektir.

// ✅ createContext kullanarak SaleContext adında bağlam (context) oluşturun ve Hero bileşenine uygun veriyi sağlayın.
// ✅ SaleContext.Provider ile Hero bileşeninin ihtiyacı olan indirim bilgisini sağlayın.
// ✅ Hero bileşeninde Her şey X indirimli olsun yazısını, SaleContext içindeki dinamik bir değerle değiştirin.
// ✅ useContext kullanarak Context verisini okuyun ve indirim oranını metin içinde dinamik olarak gösterin ("Her şey %50 indirimli olsun").
// ✅ Eğer Context değeri yoksa, varsayılan olarak %20 indirim gösterilsin.
// ✅ Context değerini global olarak yönetebilmek için App bileşeninde state ile kontrol edin ve indirim oranını değiştirebilecek buton ekleyin.

// Bonus:
// ✨ Hero bileşeninin arka planına bulanık backdrop-filter efekti ekleyerek görselin daha okunaklı olmasını sağlayın (backdrop-blur-lg).
// ✨ Hero başlığının (h1) yazı tipini text-transparent bg-clip-text özelliğiyle degrade bir renkle değiştirin (örn: bg-gradient-to-r from-yellow-400 to-red-500).
// ✨ hover: kullanarak butonun üzerine gelindiğinde hafifçe büyümesini sağlayın (scale-105 transition-transform).
// ✨ Butona tıklandığında ufak bir "click" efekti oluşturun (active:scale-95).
// ✨ Ekran genişliğine göre Hero bileşeninin padding ve margin ayarlarını değiştiren class'lar kullanın (sm:py-64 lg:px-0 gibi).
// ✨ Eğer SaleContext içinde indirim oranı %50 veya daha büyükse, arka plan rengini otomatik olarak kırmızıya (bg-red-700) çevirin.

const SaleContext = createContext(20);
export default function App() {
  const [discount, setDiscount] = useState(20);

  return (
    <SaleContext.Provider value={discount}>
      <Hero />
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setDiscount(20)}
          className="px-4 py-2 bg-gray-800 text-white rounded-md hover:scale-105 active:scale-95 transition-transform"
        >
          %20 İndirim
        </button>
        <button
          onClick={() => setDiscount(50)}
          className="px-4 py-2 bg-gray-800 text-white rounded-md hover:scale-105 active:scale-95 transition-transform"
        >
          %50 İndirim
        </button>
        <button
          onClick={() => setDiscount(70)}
          className="px-4 py-2 bg-gray-800 text-white rounded-md hover:scale-105 active:scale-95 transition-transform"
        >
          %70 İndirim
        </button>
      </div>
    </SaleContext.Provider>
  );
}

function Hero() {
  const discount = useContext(SaleContext) || 20;

  return (
    <div
      className={`relative ${discount >= 50 ? "bg-red-700" : "bg-gray-900"}`}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <Image
          src="/hero-full-width.jpg"
          alt="Office Supplies"
          className="h-full w-full object-cover object-center"
          width={500}
          height={500}
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-lg" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center sm:py-64 lg:px-0">
        <h1 className="text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
          Her şey %{discount} indirimli olsun
        </h1>
        <p className="mt-4 text-xl text-white">
          Yaz sürümümüzden seçenekler hala varken, en son gelişmelere göz atın
        </p>
        <a
          href="#"
          className="mt-8 inline-block rounded-md border border-transparent bg-white px-8 py-3 text-base font-medium text-gray-900 hover:scale-105 active:scale-95 transition-transform"
        >
          Yeni Gelenleri Satın Alın
        </a>
      </div>
    </div>
  );
}
