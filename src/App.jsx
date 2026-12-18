import logoImg from "./assets/logo.png";
import cartImg from "./assets/Vector.png";
import heroImg from "./assets/image.png";
import cat1Img from "./assets/img (1).png";
import cat2Img from "./assets/img (2).png";
import cat3Img from "./assets/img (3).png";
import cat4Img from "./assets/img (4).png";
import sale1Img from "./assets/img (5).png";
import sale2Img from "./assets/img (6).png";
import sale3Img from "./assets/img.jpg";
import sale4Img from "./assets/img.png";
import frome from "./assets/Frame 3318.png";
import card from "./assets/d5b828585c6b7bcbfcc361742162138d4fd97e69.png";

function App() {
  return (
    <div className="bg-white text-black">
    
      <div className="max-w-[1360px] mx-auto px-4 py-4 flex items-center justify-between">
        <img
          src={logoImg}
          alt="logo"
          className="w-[70px] h-[70px] object-contain"
        />

        <ul className="flex items-center gap-8">
          <li>Main Page</li>
          <li>Categories</li>
          <li>All products</li>
          <li>All sales</li>
        </ul>

        <img
          src={cartImg}
          alt="cart"
          className="w-[30px] h-[30px] object-contain"
        />
      </div>

     
      <div
        className="w-full h-[500px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${sale3Img})` }}
      >
        <div className="max-w-[1360px] w-full mx-auto px-6">
          <h1 className="max-w-[700px] text-white text-5xl font-bold leading-tight">
            Amazing Discounts on Garden Products!
          </h1>
          <button className="mt-6 bg-green-600 text-white px-7 py-3 rounded">
            Check out
          </button>
        </div>
      </div>

 
      <div className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Categories</h2>
          <button className="border px-4 py-2 rounded text-sm text-gray-600">
            All categories
          </button>
        </div>

        <div className="grid grid-cols-4 gap-5">
          <div className="text-center">
            <img
              src={card}
              alt="Fertilizer"
              className="w-full h-[260px] object-cover rounded-lg"
            />
            <p className="mt-2 font-medium">Fertilizer</p>
          </div>

          <div className="text-center">
            <img
              src={sale4Img}
              alt="Protective products and septic tanks"
              className="w-full h-[260px] object-cover rounded-lg"
            />
            <p className="mt-2 font-medium">
              Protective products and septic tanks
            </p>
          </div>

          <div className="text-center">
            <img
              src={cat1Img}
              alt="Planting material"
              className="w-full h-[260px] object-cover rounded-lg"
            />
            <p className="mt-2 font-medium">Planting material</p>
          </div>

          <div className="text-center">
            <img
              src={cat2Img}
              alt="Tools and equipment"
              className="w-full h-[260px] object-cover rounded-lg"
            />
            <p className="mt-2 font-medium">Tools and equipment</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 py-6">
        <div className="bg-green-600 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-6">
            5% off on the first order
          </h2>

          <div className="grid grid-cols-2 gap-8 items-center">
            <img
              src={heroImg}
              alt="garden"
              className="w-full h-[230px] object-cover rounded-lg"
            />

            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                className="p-3 rounded border border-white bg-transparent text-white placeholder:text-white/80"
              />
              <input
                type="text"
                placeholder="Phone number"
                className="p-3 rounded border border-white bg-transparent text-white placeholder:text-white/80"
              />
              <input
                type="email"
                placeholder="Email"
                className="p-3 rounded border border-white bg-transparent text-white placeholder:text-white/80"
              />
              <button
                type="submit"
                className="bg-white text-black font-semibold py-3 rounded"
              >
                Get a discount
              </button>
            </form>
          </div>
        </div>
      </div>

     
      <div className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Sale</h2>
          <button className="border px-4 py-2 rounded text-sm text-gray-600">
            All sales
          </button>
        </div>

        <div className="grid grid-cols-4 gap-5">
          <div className="border rounded-lg overflow-hidden">
            <div className="relative">
              <img
                src={cat3Img}
                alt="Decorative forged bridge"
                className="w-full h-[250px] object-cover"
              />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                -50%
              </span>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">Decorative forged brid...</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold">$500</span>
                <span className="text-sm text-gray-400 line-through">
                  $1000
                </span>
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <div className="relative">
              <img
                src={cat4Img}
                alt="Flower basket"
                className="w-full h-[250px] object-cover"
              />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                -34%
              </span>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">Flower basket</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold">$100</span>
                <span className="text-sm text-gray-400 line-through">
                  $150
                </span>
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <div className="relative">
              <img
                src={sale1Img}
                alt="Aquarium lock"
                className="w-full h-[250px] object-cover"
              />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                -25%
              </span>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">Aquarium lock</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold">$150</span>
                <span className="text-sm text-gray-400 line-through">
                  $200
                </span>
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <div className="relative">
              <img
                src={sale2Img}
                alt="Secateurs"
                className="w-full h-[250px] object-cover"
              />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                -17%
              </span>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">Secateurs</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold">$199</span>
                <span className="text-sm text-gray-400 line-through">
                  $240
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

  
      <div className="max-w-[1360px] mx-auto px-4 pb-12">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <div className="grid grid-cols-2 gap-5 mb-6">
          <div className="bg-gray-100 p-5 rounded-lg">
            <p className="text-sm text-gray-500">Phone</p>
            <p className="text-2xl font-semibold mt-1">+7 (499) 350-66-04</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg">
            <p className="text-sm text-gray-500">Socials</p>
            <div className="flex gap-3 mt-2">
              <img
                src={frome}
                alt="ig"
                className="w-[70px] h-[50px] object-contain"
              />
            </div>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg">
            <p className="text-sm text-gray-500">Address</p>
            <p className="text-2xl font-semibold mt-1">
              Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
            </p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg">
            <p className="text-sm text-gray-500">Working Hours</p>
            <p className="text-2xl font-semibold mt-1">24 hours a day</p>
          </div>
        </div>

        <iframe
          title="map"
          src="https://www.google.com/maps?q=IThub+college,+Dubininskaya+Ulitsa,+96,+Moscow&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}

export default App;