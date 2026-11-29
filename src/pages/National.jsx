import React from 'react'
import Footer from '../companents/Footer'
import rasm1 from '../assets/rasm5.jpg'
const National = () => {
  return (
    <div className="w-full bg-[#173D30] text-white ">
      <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-white w-full max-w-[1500px] mx-auto p-4 md:p-6">
  <div className="w-full md:w-1/2">
    <h1 className="font-bold text-2xl md:text-3xl text-center mb-4">
      Milliy taomlar haqida umumiy ma'lumot
    </h1>

    <div className="space-y-4 text-sm sm:text-base leading-relaxed">
      <p>
        Milliy taomlar — har bir xalqning tarixi, madaniyati, urf-odatlari va turmush tarzini aks ettiruvchi o‘ziga xos taomlardir. O‘zbek milliy oshxonasi dunyodagi eng mazali va boy oshxonalardan biri hisoblanadi. U o‘zining xilma-xil taomlari, betakror ta'mi, xushbo‘y hidi va tayyorlanish an'analari bilan mashhur. O‘zbek milliy taomlari asrlar davomida shakllanib, avloddan-avlodga o‘tib kelgan.
      </p>
      <p>
        O‘zbek oshxonasida palov, manti, somsa, lag‘mon, norin, shashlik, sho‘rva, chuchvara va mastava kabi taomlar alohida o‘rin egallaydi. Ularning har biri o‘ziga xos tayyorlanish usuli va mazaga ega. Masalan, palov guruch, go‘sht, sabzi, piyoz va turli ziravorlardan tayyorlanadi. Manti xamir ichiga qiymalangan go‘sht va piyoz solib, bug‘da pishiriladigan taomdir. Somsa esa go‘sht, piyoz yoki boshqa masalliqlar solingan xamirdan tayyorlanib, tandirda yoki pechda pishiriladi. Lag‘mon esa cho‘zma xamir, go‘sht va sabzavotlardan tayyorlanadigan mazali taom hisoblanadi.
      </p>
      <p>
        Milliy taomlarni tayyorlashda asosan go‘sht, guruch, un, sabzi, piyoz, kartoshka, pomidor, turli ko‘katlar va ziravorlardan foydalaniladi. Ushbu mahsulotlar taomlarga o‘ziga xos ta'm va xushbo‘y hid beradi. O‘zbek oshxonasida taomlarni tayyorlash bilan bir qatorda ularni dasturxonga chiroyli tortish ham muhim ahamiyatga ega.
      </p>
      <p>
        Xulosa qilib aytganda, milliy taomlarimiz xalqimizning boy tarixi, madaniyati va an'analarini namoyon etadi. O‘zbek milliy oshxonasi nafaqat mamlakatimizda, balki dunyoning ko‘plab davlatlarida ham qadrlanadi. Milliy taomlarimizni asrab-avaylash, ularni kelajak avlodlarga yetkazish va dunyoga tanitish har birimiz uchun muhimdir.
      </p>
    </div>
  </div>

  <div className="w-full md:w-1/2">
    <img
      className="w-full h-64 sm:h-80 md:h-[400px] object-cover rounded-2xl"
      src={rasm1}
      alt="Milliy taomlar"
      loading="lazy"
    />
  </div>
</section>
      <div className="w-full  px-5 py-6 bg-[#173D30] text-white">
        <div className="flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-orange-300"></div>

          <h2 className="whitespace-nowrap text-xl font-semibold text-white md:text-2xl">
            Milliy Taom
          </h2>

          <div className="h-px flex-1 bg-orange-300"></div>
        </div>
      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 mt-8">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://xabar.uz/static/crop/1/5/736_736_95_1547113144.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            To'y Oshi
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAgUhH4UdhBa54SsL4iKtbW5EvpxA1queMkJoPqmaoVQaHPXE2rYMg8DY&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Manti
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://avatars.mds.yandex.net/get-altay/16411237/2a0000019c4d3cc935640c3d589eadc3f8a1/L_height"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Beshbarmoq
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9BR2NgP3iae_X1y99j45wVVWvH_A7If73jLcUZNCxPgW7J__cVREEGKtK&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Norin
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

      </div>

      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 mt-8">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiBgPUF3rWev4ONXlO3ErB1wgUOKTcL6TWFRldoBh3uKHATNIHw3uH1d1_&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Chuchvara
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0avD-71PhJT7dqCtpm31fIPKQ3tpByQXdiyWF3BW7dibqCHEdzw8zpTE&s=10 "
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Lag‘mon
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSop13wMufujUu9-cH0BBM8SE6LFKufdycM4GAFiYjLRHdezBQ4R6bmlI&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Sho‘rva
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQIAC8J_EVCEAk_pURlkLBcuEIUpQtULBlUsXBXThF-ujd3zLDAdv9yhM&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Dimlama
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 mt-8">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5umnQfMS04t1sRpeXCnDRKUpquw7mjRs0_OdPIp3lTY9hajMsUXQAKe8&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Qozon kabob
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbwdq0CxoOL0PzJGvLtIWkyc3eDQKRaztXigOX-5vXxikdjDH9wm5C5PUg&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Mastava
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaHcWT_X7AAoJW9GpNOCsNz_A8lJYKr7KqHkPsXcSL7XizT1SrrhayBxSx&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Moshkichiri
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://avatars.mds.yandex.net/get-altay/15388054/2a0000019a5e144fc97be158c5462220a385/L_height"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Somsa
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 mt-8">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAbsY_bzjavxKy0mq6B5Uy4n28VilhkvlpzKQ5nTHuOuAncIeqyl2svoPY&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Tuxum barak
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZYuy6H-wzsIRfODRersoVymXfgwhal67NYRngWwvlQCnpiYX4_Qn7UKI_&s=10https://fort.crimea.com/catering/uploads/fotos/e03a97e9-c34a-11e9-9c76-54a05051519a_1.jpg"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Qovurma lag‘mon
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_4gX_en20PQ0HVmB1TL_vNUYdnM_Mvf-IYLMw35-OcjDcwYeCHkv2OE8&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
           Qaynatma sho‘rva
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ36HTQ86Cn-SqFMPgl-eu-QGMrk5vUpk21Uw6IaurNeQvrXKZmfFtTIj-L&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
           Bedana kabob
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

      </div>
      <div className="w-full bg-[#173D30] px-5 py-6 text-white">
        <div className="flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-orange-300"></div>

          <h2 className="whitespace-nowrap text-xl font-semibold text-white md:text-2xl">
            Shashliklar
          </h2>

          <div className="h-px flex-1 bg-orange-300"></div>
        </div>
      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 mt-8">

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5wZWVyBONOjDtltN5l9lwDF41C4Ibbp3Wk5Takd6mZ8lJaFJ-hSopS3ce&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Mol Go'shtidan Shashlik
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-[#ffefd6]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5iaoqMqUX8jOLepxeXJzUa4D91jnmkFCM8s16-NiYqvv8jBC9kiarJgc&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Qo'y Go'shtidan Shashlik
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://i.ytimg.com/vi/tuaRgi6-CZg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBJshl1gz1cySLgR5ilrkrVMnbJGA"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            To'vuq Qanotidan Shashlik
          </p>
          <p className="mt-1 text-xl text-gray-400">xxxx г</p>
        </div>

        <div className="group cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-[20px] bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR0qbbCeunupN_H3MRgS1w_XF4to1Vz11RZmQfUO1uU5NiZx4qYjz5D0Y&s=10"
              alt=""
              className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-1"
            />
          </div>
          <h3 className="mt-2 text-xl font-semibold">xxxx</h3>
          <p className="mt-1 text-XL transition-colors duration-300 group-hover:text-orange-600">
            Qiyma Shashlik
          </p>
          <p className="mt-1 text-xl text-gray-400">xxx г</p>
        </div>

      </div>

      <Footer />
    </div>
  )
}

export default National