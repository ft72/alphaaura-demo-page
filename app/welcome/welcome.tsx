import React from "react";

export function Welcome() {
  const [timeLeft, setTimeLeft] = React.useState(5 * 60);

  const countDown = () => {
    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  };

  React.useEffect(() => {
    const cleanup = countDown();
    return cleanup;
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  return (
    <main className="bg-white font-[montserrat] text-black min-h-screen flex flex-col">
      <div className="sm:p-4 p-3 font-sans bg-black text-sm sm:text-lg text-white text-center w-full sm:font-bold">
        Special Offer Unlocked - Do Not Close This Page Or Go Back To Avoid
        Being Charged Twice!
      </div>
      <div className="flex items-center max-w-[1200px] mx-auto w-full justify-between px-4 py-5">
        <img src="/logo.png" className="sm:h-6 h-5" alt="" />
        <img src="/secure.webp" className="sm:h-9 h-6" alt="" />
      </div>
      <div className="text-center bg-black p-5">
        <p className="text-white sm:text-[24px] text-[20px] font-bold max-w-4xl mx-auto sm:leading-tight leading-[28.6px] tracking-normal mb-5">
          Wait! You Qualify For An Extra ONE Month Supply Of Our Liquid Cayenne
          Pepper Drops At 60% OFF!
        </p>
        <p className="text-white sm:text-xl text-lg tracking-tight italic font-medium">
          *Limited Time Offer For New Customers Only!*
        </p>
      </div>

      <section className="max-w-5xl mx-2.5 pt-2.5 border border-gray-400 mt-3 grid grid-cols-1 md:grid-cols-2 md:mx-auto">
        <div className="px-4 order-2 md:order-1">
          <hr className="border-gray-400 mx-2 my-2" />
          <h2 className="text-[#292929] sm:text-3xl text-[22px] text-center sm:text-left font-bold mb-6 sm:leading-[2.4rem]">
            Get An Extra Bottle Of Our Cayenne Pepper Liquid Drops For 60% Off!
            <span className="text-[#2e308f]"> - </span>
            <span className="text-[#D0021B]"> Today Only</span>
          </h2>

          <div className="ml-2">
            <div className="flex items-center mb-3.5">
              <img src="/hair.png" className="w-[30px]" alt="" />
              <p className="text-[15px] text-[#303030] ml-3.5 font-bold">
                Boosts Blood Flow
              </p>
            </div>
            <div className="flex items-center mb-3.5">
              <img src="/immunity.png" className="w-[30px]" alt="" />
              <p className="text-[15px] text-[#303030] ml-3.5 font-bold">
                Fights Inflammation
              </p>
            </div>
            <div className="flex items-center mb-3.5">
              <img src="/drop.png" className="w-[30px]" alt="" />
              <p className="text-[15px] text-[#303030] ml-3.5 font-bold">
                Strengthens Bones And Muscle
              </p>
            </div>
          </div>
          <hr className="border-gray-400 mx-2 my-2" />

          <div className="flex items-center justify-center p-[10px] bg-[#FFF5D4] border-[red] border rounded-[10px]">
            <img src="/check.webp" className="px-2" alt="" />
            <p className="text-[#303030] text-base">
              Your Bonus One Month Supply of your Liquid Cayenne Pepper Drops at
              a HUGE discount is reserved for{" "}
              <span className="font-black text-[#c8202f]">{formatTime(timeLeft)}</span>
            </p>
          </div>
          <div className="flex items-center justify-center p-4">
            <div className="flex-1 flex flex-col items-center border-r border-gray-400">
              <p className="text-[#303030] text-[19px] -mb-2">Retail Price:</p>
              <p className="text-[#303030] text-[38px] font-bold line-through flex items-baseline">
                $40.&nbsp; <p className="text-xl line-through"> 00 </p>
              </p>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <p className="text-[#303030] text-[19px] -mb-2">Offer Price:</p>
              <p className="text-[#303030] text-[38px] font-bold flex items-baseline">
                $18.<p className="text-xl"> 00 </p>
              </p>
            </div>
          </div>
          <button
            className="bg-[#BE0000] px-2.5 py-5 mt-2.5 border border-white leading-[22px] text-center text-xl font-bold text-white rounded-[10px] cursor-pointer shadow-[0_0px_4px_0px_rgba(37,42,50,0.32)] w-full hover:bg-[#a30000] transition duration-300"
            style={{ boxShadow: "RGB(37 42 50 / 32%) 0 1px 4px 1px" }}
          >
            Yes, Add My ONE Month Supply At A HUGE Discount
          </button>
          <a
            href="#"
            className="text-[#525659] text-center text-[15px] mt-3.5 block underline mb-2"
          >
            No Thanks, My Health Is In Great Condition and I Don’t Need This
            Discount
          </a>
        </div>
        <div className="bg-[#f9f8fd] order-1 md:order-2">
          <div className="text-center mx-auto mt-2">
            <p className="text-[21px] text-[#292929] font-bold leading-tight">
              🎁 ALPHAURA
            </p>
            <p className="text-[21px] text-[#292929] font-bold leading-tight">
              "Thank You" Giveaway!🎁
            </p>
          </div>
          <div className="border border-gray-800 my-3 mx-2.5 object-cover">
            <img src="/product.png" className="w-full mt-2" alt="" />
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-3 text-center w-full  gap-8 max-w-5xl mx-auto mt-6 mb-10">
        <div className="bg-[#f5f5f5] py-5 px-2.5 rounded-b-3xl relative">
          <div className="absolute -top-6 right-8 flex items-center justify-center rounded-full bg-black size-[50px]">
            <img src="/quote.svg" className="size-[27.5px]" alt="" />
          </div>
          <p className="text-[#FFD700] text-[22px] p-[1px]">★★★★★</p>
          <p className="text-[#303030] text-[19px] mt-2 mb-4 font-bold">
            BEYOND my expectations!
          </p>
          <p className="text-[#303030] text-base leading-[28.8px]">
            "I was skeptical about liquid drops, but wow! My energy levels are
            through the roof and my joint pain from years of running has
            practically disappeared. The taste is intense but totally worth it."
          </p>
        </div>
        <div className="bg-[#f5f5f5] py-5 px-2.5 rounded-b-3xl relative">
          <div className="absolute -top-6 right-8 flex items-center justify-center rounded-full bg-black size-[50px]">
            <img src="/quote.svg" className="size-[27.5px]" alt="" />
          </div>
          <p className="text-[#FFD700] text-[22px] p-[1px]">★★★★★</p>
          <p className="text-[#303030] text-[19px] mt-2 mb-4 font-bold">
            My doctor recommended this!
          </p>
          <p className="text-[#303030] text-base  leading-[28.8px]">
            "I started taking these for heart health after my scare last year.
            My cardiologist was impressed with my latest tests. The beetroot
            really does make a difference with circulation."
          </p>
        </div>
        <div className="bg-[#f5f5f5] py-5 px-2.5 rounded-b-3xl relative">
          <div className="absolute -top-6 right-8 flex items-center justify-center rounded-full bg-black size-[50px]">
            <img src="/quote.svg" className="size-[27.5px]" alt="" />
          </div>
          <p className="text-[#FFD700] text-[22px] p-[1px]">★★★★★</p>
          <p className="text-[#303030] text-[19px] mt-2 mb-4 font-bold">
            Never felt better!
          </p>
          <p className="text-[#303030] text-base  leading-[28.8px]">
            "Been using for 6 weeks and my bone density scan showed improvement
            for the first time in years. My doctor asked what I was doing
            differently. These drops pack a serious punch!"
          </p>
        </div>
      </div>

      <div className="fixed bottom-2 left-0 right-0 mx-4 sm:hidden">
        <button
          className="bg-[#BE0000] px-2.5 py-5 mt-2.5 border border-white leading-[22px] text-center text-xl font-bold text-white rounded-[10px] cursor-pointer shadow-[0_0px_4px_0px_rgba(37,42,50,0.32)] w-full hover:bg-[#a30000] transition duration-300"
          style={{ boxShadow: "RGB(37 42 50 / 32%) 0 1px 4px 1px" }}
        >
          Yes, Add My ONE Month Supply At A HUGE Discount
        </button>
      </div>

      <footer className="bg-[#f7f7f7] border-t border-black pt-5 px-5 pb-2.5">
        <div className="max-w-5xl mx-auto text-center text-[14px] text-[#303030]">
          <img src="/logo.png" className="mx-auto h-[30px]" alt="" />
          <p className="font-bold mt-2 text-[13px] text-[#303030]">
            24/7 customer service that actually cares!
          </p>
          <p className="text-[13px] text-[#303030]">
            Contact our customer support team:{" "}
            <span className="font-bold">support@alphaura.reamaze.com</span>
          </p>
          <div className="flex items-center justify-center gap-10 max-w-lg mx-auto mt-3">
            <a
              href="#"
              className="text-[12px] text-[#303030] hover:text-[#56B6C1] transition-all duration-300 ease-in-out"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-[12px] text-[#303030] hover:text-[#56B6C1] transition-all duration-300 ease-in-out"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[12px] text-[#303030] hover:text-[#56B6C1] transition-all duration-300 ease-in-out"
            >
              Refund Policy
            </a>
            <a
              href="#"
              className="text-[12px] text-[#303030] hover:text-[#56B6C1] transition-all duration-300 ease-in-out"
            >
              Shipping & Delivery
            </a>
          </div>
          <p className="text-[12px] text-[#303030] mt-2.5">© 2025, Alphaura</p>
        </div>
      </footer>
    </main>
  );
}
