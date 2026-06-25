import React from 'react';
import { User } from 'lucide-react';
import './Intro.css';

function Intro() {
  return (
    <section className="intro">
      <p className="intro-eyebrow"><User size={14} />Perfil</p>
      <p className="intro-text">
        Soy desarrolladora web full stack, con experiencia tanto en frontend como en backend. Cuento
        con pensamiento lógico para abordar problemas de forma ordenada, comunicación asertiva y buena
        disposición para el trabajo en equipo.
      </p>
      <p className="intro-text">
        La creatividad y la parte visual son aspectos que me importan especialmente: disfruto pensar no
        solo en que algo funcione, sino en cómo se va a sentir usarlo. Soy un poco perfeccionista,
        porque quiero que el resultado final salga bien, aunque también soy paciente cuando las cosas
        no resultan a la primera y requieren ajustes.
      </p>
      <p className="intro-text">
        Me gusta aprender cosas nuevas constantemente y me adapto con facilidad a distintas dinámicas
        y herramientas de trabajo. Estoy dispuesta a dar lo mejor de mí en cada proyecto, enfocándome
        en construir soluciones completas y bien pensadas que, al final, dejen satisfecho al usuario
        que las usa.
      </p>
    </section>
  );
}

export default Intro;
