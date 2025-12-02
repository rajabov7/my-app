"use client";

export default function BrowseStyle() {

  const styles = [
    { image: "\Frame 61.png", w: 407, h: 289 },
    { image: "\Frame 62.png", w: 684, h: 289 },
    {  image:"\Frame 64.png", w: 684, h: 289 },
    { image: "\Frame 63.png", w: 407, h: 289 },
  ];

  return (
    <section className="py-24 flex justify-center mt-28">

      {/* 🟦 ORQA FON (1240px kenglik + radius + background-color) */}
      <div
        className="rounded-3xl p-14"
        style={{ width: "1240px", background: "#F0F0F0" }}
      >

        <h1 className="text-5xl font-black text-center text-black mb-16">
          BROWSE BY DRESS STYLE
        </h1>

        {/* 2 qatorlik layout */}
        <div className="flex flex-col gap-12">

          {/* 1-qator */}
          <div className="flex gap-8">
            {/* 1-rasm */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[0].w, height: styles[0].h }}
            >
              <p className="absolute top-5 left-5 text-2xl font-bold text-black z-10">{styles[0].title}</p>
              <img src={styles[0].image} className="w-full h-full object-cover" />
            </div>

            {/* 2-rasm */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[1].w, height: styles[1].h }}
            >
              <p className="absolute top-5 left-5 text-2xl font-bold text-black z-10">{styles[1].title}</p>
              <img src={styles[1].image} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* 2-qator */}
          <div className="flex gap-8">
            {/* 3-rasm */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[2].w, height: styles[2].h }}
            >
              <p className="absolute top-5 left-5 text-2xl font-bold text-black z-10">{styles[2].title}</p>
              <img src={styles[2].image} className="w-full h-full object-cover" />
            </div>

            {/* 4-rasm */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[3].w, height: styles[3].h }}
            >
              <p className="absolute top-5 left-5 text-2xl font-bold text-black z-10">{styles[3].title}</p>
              <img src={styles[3].image} className="w-full h-full object-cover" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
