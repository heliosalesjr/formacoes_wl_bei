"use client";
import { useEffect, useRef } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';

import Image from "next/image";
import { titleFont } from "@/lib/fonts";

export default function Met4() {

  const ref = useRef();
  const { markAsViewed } = useSidebar();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markAsViewed('met-4');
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
    <div ref={ref} id="met-4" className="scroll-mt-20 bg-gray-100 dark:bg-slate-700 py-16 px-6 flex justify-center rounded-2xl shadow-2xl">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Coluna Esquerda */}
        <div className="space-y-6 mx-4">
          <h2 className={`${titleFont.className} text-3xl font-bold text-slate-700 dark:text-slate-200`}>
            Como trabalhar os Projetos em Sala de Aula
          </h2>
          <p className="text-gray-800 dark:text-slate-200 text-lg leading-relaxed">
            Existem várias formas de trabalhar por projetos, e na coleção <strong>Aprendendo a Lidar com Dinheiro</strong>, sugerimos <strong>projetos ao longo das aulas como fator de mobilização para engajar os estudantes</strong>, constituindo uma forma interessante e divertida de aplicar os conteúdos aprendidos. Ao fim de cada projeto, os estudantes devem apresentar os resultados para a comunidade escolar.
          </p>
        </div>

        {/* Coluna Direita */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Image
            src="/abp.jpg"
            alt="Capa do livro Aprendizagem baseada em Projetos: educação diferenciada para o século XXI, de William N. Bender, editora Penso"
            width={300}
            height={400}
            className="rounded-xl shadow-md"
          />
          <p className="text-sm text-gray-600 dark:text-slate-300">
            <strong>Sugestão de leitura:</strong><br />
            <em>Aprendizagem baseada em projetos</em>, de William N. Bender
          </p>
        </div>
      </div>
    </div>
  );
}
