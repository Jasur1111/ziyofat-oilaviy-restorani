import React from 'react'
import Footer from '../companents/Footer'
import rasm1 from '../assets/rasm7.jpg'
const Drinks = () => {
  return (
    <div className='bg-[#173D30] text-white'>
      <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-white w-full max-w-[1500px] mx-auto p-4 md:p-6">
        <div className="w-full md:w-1/2">
          <h1 className="font-bold text-2xl md:text-3xl text-center mb-4">
            Ichimliklar haqida umumiy ma'lumot
          </h1>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              Ichimliklar inson kundalik hayotida muhim o‘rin tutadigan mahsulotlardan biridir. Ular organizmni suyuqlik bilan ta'minlash, chanqoqni qondirish va taomlanish jarayonini yanada yoqimli qilish uchun iste'mol qilinadi. Ichimliklar turli xil meva, sabzavot, sut, choy, qahva va boshqa tabiiy mahsulotlardan tayyorlanadi. Har bir xalqning o‘ziga xos milliy ichimliklari mavjud bo‘lib, ular milliy madaniyat va urf-odatlarning bir qismi hisoblanadi.
            </p>
            <p>
              Ichimliklar asosan issiq va sovuq turlarga bo‘linadi. Issiq ichimliklarga choy, qahva, kakao va turli o‘simlik damlamalari kiradi. Sovuq ichimliklarga esa meva sharbatlari, kompot, limonad, mors, muzdek choy va turli mevali kokteyllar kiradi. Har bir ichimlik o‘zining ta'mi, tayyorlanish usuli va tarkibi bilan farqlanadi.
            </p>
            <p>
              O‘zbek xalqining kundalik hayotida choy alohida o‘rin egallaydi. Ko‘k choy va qora choy eng ko‘p iste'mol qilinadigan ichimliklar hisoblanadi. Choy mehmon kutishda, oilaviy suhbatlarda va ovqatlanish vaqtida dasturxonga tortiladi. Shuningdek, qatiq, ayron, chalop va turli mevali sharbatlar ham xalqimiz orasida mashhur. Ayniqsa, yozning issiq kunlarida salqin ichimliklar chanqoqni qondirishda muhim ahamiyatga ega.
            </p>
            <p>
              Xulosa qilib aytganda, ichimliklar inson hayotida muhim ahamiyatga ega. Ular chanqoqni qondirish, organizmni suyuqlik bilan ta'minlash va dasturxonni yanada boyitishga xizmat qiladi. Turli xil ichimliklarni me'yorida iste'mol qilish va kundalik hayotda toza suv ichishga e'tibor berish muhimdir.
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <img
            className="w-full h-64 sm:h-80 md:h-[500px] object-cover rounded-2xl"
            src={rasm1}
            alt="Ichimliklar"
            loading="lazy"
          />
        </div>
      </section>
      <div className="w-full  px-5 py-6 bg-[#173D30] mt-4">
        <div className="flex w-full items-center gap-3 bg-[#173D30]">
          <div className="h-px flex-1 bg-orange-300 "></div>

          <h2 className="whitespace-nowrap text-xl font-semibold text-white md:text-2xl">
            Ichimliklar
          </h2>

          <div className="h-px flex-1 bg-orange-300"></div>
        </div>
      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://olcha.uz/image/675x900/products/2023-01-16/gazirovannyy-napitok-coca-cola-2-l-190705-0.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300  group-hover:text-orange-600">
            Coca-Cola
          </p>
          <p className="mt-1 text-xs text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://images.uzum.uz/ce8a878v1htd23airm6g/t_product_540_high.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Fanta
          </p>
          <p className="mt-1 text-xs text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://dostavo4ka.uz/upload-file/2021/05/05/5729/25d8aeea-6691-4d1f-bf36-1be59dd65459.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Sprite
          </p>
          <p className="mt-1 text-xs text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://images.uzum.uz/dajuqd5kiblcbcb6hu10/t_product_540_high.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Fusetea
          </p>
          <p className="mt-1 text-xs text-gray-400">xxxx г</p>
        </div>

      </div>
      <div className="px-5 py-4 mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://schetchik.uz/wa-data/public/shop/products/00/webp/45/32/3245/images/9647/1342.970.360.webp"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Bliss
          </p>
          <p className="mt-1 text-2xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrvXRZQOxRakewQWWcGsWt6Ld62qCTDaQYtly71PTHpIM_ziJAQH4H3o0&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Dinay
          </p>
          <p className="mt-1 text-2xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHfR6F8bUKk54q3c7U3WL9ZxP-J8ZWSu6AJeTa80hXJQ&s"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Lipton
          </p>
          <p className="mt-1 text-2xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://bozorcom.ams3.cdn.digitaloceanspaces.com/media/products/olma_HUAiZYN.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-xl transition-colors duration-300 group-hover:text-orange-600">
            Garden
          </p>
          <p className="mt-1 text-2xl text-gray-400">xxxx г</p>
        </div>

      </div>
      <Footer />
    </div>
  )
}

export default Drinks