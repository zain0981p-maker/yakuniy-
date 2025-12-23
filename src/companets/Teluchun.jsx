import React from "react";
import logo from "../assets/i.png"; 

function Salom() {
  return (
    <section className="min-h-screen bg-[#1e1a35] flex items-center justify-center px-4">
      <div className="w-full max-w-82">

        
        <div className="flex justify-center mb-">
          <img
            src={logo}
            alt="IMTIHON.UZ logo"
            className="w-60"
          />
        </div>

      
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-xl font-semibold text-black mb-6">
            Kirish
          </h2>


          <label className="block mb-4">
            <p className="text-sm text-gray-600 mb-1">
              Telefon raqamni kiriting
            </p>
            <input
              type="tel"
              placeholder="91 555 55 55"
              className="w-full h-11 px-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          
          <label className="block mb-4">
            <p className="text-sm text-gray-600 mb-1">Parol</p>
            <input
              type="password"
              placeholder="********"
              className="w-full h-11 px-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="w-4 h-4 accent-indigo-600" />
              Eslab qolish
            </label>

            <a href="#" className="text-sm text-indigo-600 hover:underline">
              Parolni unutdingizmi?
            </a>
          </div>

          <button className="w-full h-11 bg-[#1e1a35] text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
            Kirish
          </button>

          <div className="flex items-center gap-3 my-6">
            <hr className="flex-1" />
            <span className="text-sm text-gray-500">Yoki</span>
            <hr className="flex-1" />
          </div>


          <div className="text-center text-sm">
            <p className="text-gray-600">
              Hali ro‘yxatdan o‘tmadingizmi?
            </p>
            <a href="#" className="text-indigo-600 font-medium hover:underline">
              Ro‘yxatdan o‘tish
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Salom;
