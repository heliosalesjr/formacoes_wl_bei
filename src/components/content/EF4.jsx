"use client";
import { useEffect, useRef } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import React from 'react'
import Image from 'next/image'
import { titleFont } from '@/lib/fonts'

const EF4 = () => {

  const ref = useRef();
  const { markAsViewed } = useSidebar();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markAsViewed('ef-4');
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

    <div ref={ref} id="ef-4" className='scroll-mt-20 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 mb-8'>
      <div className="relative min-h-[60vh] w-full">
        <Image
          src="/bei_banner.jpeg" // Caminho relativo à pasta /public
          alt="Banner da BEĨ Educação: o logotipo sobre a foto de jovens sentados no chão estudando com cadernos e notebook"
          fill
          className="object-cover object-top transition-transform duration-500 ease-in-out hover:scale-105"
          priority
        />
      </div>
      <div className="px-6 py-8 max-w-5xl mx-auto">
        <h1 className={`${titleFont.className} text-3xl font-bold mb-4 text-center text-slate-800 dark:text-slate-200`}>
          Compreendendo o programa da <span style={{ whiteSpace: 'nowrap' }} className='font-bold'>BEĨ Educação</span> e a Aprendizagem Baseada em Projetos
        </h1>
        <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-200">
          O Programa de Educação Financeira da <span style={{ whiteSpace: 'nowrap' }} className='font-bold'>BEĨ Educação</span> foi elaborado com o objetivo de levar para a sala de aula a Educação Financeira, ancorada na disciplina de Matemática, por meio de um material acessível, que amparado em problemas reais do dia a dia, pretende despertar e mobilizar a atenção do estudante para lidar de forma responsável com seus recursos ao mesmo tempo que aprende conceitos fundamentais da Matemática.
        </p>
      </div>
    </div>
  )
}

export default EF4
