"use client";

import Image from "next/image";

export default function BrowseStyle() {

  const styles = [
    { image: "/frame61.png", w: 407, h: 289 },
    { image: "/frame62.png", w: 684, h: 289 },
    { image: "/frame64.png", w: 684, h: 289 },
    { image: "/frame63.png", w: 407, h: 289 },
  ];

  return (
    <section className="py-24 flex justify-center mt-28">
      <div
        className="rounded-3xl p-14"
        style={{ width: "1240px", background: "#F0F0F0" }}
      >
        <h1 className="text-5xl font-black text-center text-black mb-16">
          BROWSE BY DRESS STYLE
        </h1>

        <div className="flex flex-col gap-12">

          {/* 1-qator */}
          <div className="flex gap-8">

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[0].w, height: styles[0].h }}
            >
              <Image
                src={styles[0].image}
                alt="dress style"
                width={styles[0].w}
                height={styles[0].h}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[1].w, height: styles[1].h }}
            >
              <Image
                src={styles[1].image}
                alt="dress style"
                width={styles[1].w}
                height={styles[1].h}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 2-qator */}
          <div className="flex gap-8">

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[2].w, height: styles[2].h }}
            >
              <Image
                src={styles[2].image}
                alt="dress style"
                width={styles[2].w}
                height={styles[2].h}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ width: styles[3].w, height: styles[3].h }}
            >
              <Image
                src={styles[3].image}
                alt="dress style"
                width={styles[3].w}
                height={styles[3].h}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
