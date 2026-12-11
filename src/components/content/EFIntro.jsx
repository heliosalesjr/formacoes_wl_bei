'use client'

import React from 'react'
import { useEffect, useRef } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/autoplay'

const images = [
  {
    src: 'fin1.jpg',
    alt: 'Tela de computador exibindo um gráfico de velas do mercado financeiro, com cotações em alta e em baixa.',
  },
  {
    src: 'piggy3.png',
    alt: 'Mão colocando uma moeda de um real em um cofre de porquinho, com outras moedas sobre a mesa.',
  },
  {
    src: 'fin3.jpg',
    alt: 'Pessoa entregando um cartão de crédito a um atendente, ao lado de uma máquina de cartão.',
  },
]

const EFIntro = () => {

  const ref = useRef();
  const { markAsViewed } = useSidebar();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markAsViewed('ef-intro');
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [markAsViewed]);

  return (
    <div ref={ref} id="ef-intro" className="scroll-mt-20 relative w-full h-[50vh] overflow-hidden rounded-lg shadow-2xl">
      {/* Texto sobreposto */}
      <div className="absolute bottom-0 left-0 w-full bg-black/60 text-white px-6 py-4 z-10">
        <p className="max-w-4xl mx-auto text-sm md:text-base leading-relaxed text-center">
          Segundo a Organização para a Cooperação e Desenvolvimento Econômico{' '}
          <a
            href="https://www.oecd.org/en/publications/improving-financial-literacy_9789264012578-en.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2 hover:text-blue-300 transition-colors"
          >
            (OCDE, 2005)
          </a>
          , a Educação Financeira pode ser definida como o processo pelo qual consumidores e/ou investidores financeiros melhoram sua compreensão sobre produtos e conceitos financeiros para desenvolver a capacidade de adquirir as habilidades e a confiança necessárias para se tornarem mais conscientes dos riscos na hora da tomada de decisões.
        </p>
      </div>

      {/* Carrossel Swiper */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        className="w-full h-full"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx} className="relative">
            <Image
              src={`/${img.src}`}
              alt={img.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default EFIntro
