import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { MessageSquare, Phone, Mail, MapPin, Clock, CircleCheck as CheckCircle2 } from 'lucide-react';
import CtaBanner from "@/components/sections/cta-banner";
import ServiceBenefits from "@/components/sections/service-benefits";
import { getWhatsAppLink } from '@/lib/contact-config';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import MedicalDisclaimer from '@/components/ui/medical-disclaimer';
import RelatedServices from '@/components/ui/related-services';
import { JsonLd } from '@/components/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Ansiedad, Depresión e Insomnio Medellín | Dr. Obregón",
  description:
    "Abordaje médico en Medellín para trastornos de ansiedad, depresión e insomnio en adultos, descartando causas metabólicas o tiroideas asociadas.",
  path: "/servicios/consulta-medicina-interna/enfermedades-psiquiatricas",
  image: "/Enfermedades-psiquiatricas.jpg",
  imageAlt: "Tratamiento de ansiedad, depresión e insomnio en Medellín",
});

const faqs = [
  {
    question: "¿Qué se evalúa en la historia clínica de consulta psiquiátrica?",
    answer: "Se realiza evaluación completa del inicio y duración de síntomas, factores precipitantes, funcionalidad laboral y social, consumo de cafeína/alcohol, medicamentos actuales, comorbilidades médicas, y antecedentes familiares psiquiátricos."
  },
  {
    question: "¿Qué tamizajes se utilizan en la consulta?",
    answer: "Se usan escalas validadas como PHQ-9 para depresión, GAD-7 para ansiedad, ISI para insomnio, y STOP-BANG para apnea del sueño. Estos cuestionarios permiten cuantificar severidad y monitorear respuesta al tratamiento."
  },
  {
    question: "¿Cómo se evalúa el riesgo de ideación suicida?",
    answer: "Se realiza evaluación estructurada de riesgo incluyendo presencia de ideación suicida, plan específico, intento previo, acceso a medios, y factores de protección. Este es un aspecto crítico de la consulta que se maneja con seriedad."
  },
  {
    question: "¿Qué exámenes se solicitan para descartar causas médicas?",
    answer: "Panel base: hemograma (anemia), TSH (disfunción tiroidea), ferritina/B12 (fatiga), glicemia/HbA1c (si hay comorbilidad). Si hay sospecha de apnea: polisomnografía o poligrafía respiratoria domiciliaria. Evaluación especializada si síntomas complejos."
  },
  {
    question: "¿Cuál es el tratamiento de primera línea para el insomnio?",
    answer: "La terapia cognitivo-conductual para el insomnio (CBT-I) es la primera línea, incluyendo higiene del sueño y técnicas conductuales. Medicación se utiliza solo cuando está indicado y de forma corta plazo, considerando riesgos y beneficios individuales."
  },
  {
    question: "¿Cómo se maneja la apnea obstructiva del sueño?",
    answer: "Incluye pérdida de peso cuando aplica, CPAP o autoPAP como tratamiento principal, dispositivos de avance mandibular en casos seleccionados, manejo de rinitis/obstrucción nasal, y coordinación con neumología si es necesario."
  }
];

const conditions = [
  "Insomnio Conciliatorio",
  "Insomnio de Mantenimiento",
  "Apnea del Sueño",
  "Trastorno de Ansiedad",
  "Trastornos Depresivos",
  "Trastornos de la Alimentación"
];

const EnfermedadesPsiquiatricasPage = () => {
  const benefits = [
    "Manejo integral del insomnio",
    "Tratamiento de trastornos de ansiedad",
    "Control efectivo de depresión",
    "Diagnóstico de apnea del sueño",
    "Terapia conductual del sueño",
    "Enfoque médico holístico"
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://internistamedellin.com" },
      { "@type": "ListItem", "position": 2, "name": "Consulta de Medicina Interna", "item": "https://internistamedellin.com/servicios/consulta-medicina-interna" },
      { "@type": "ListItem", "position": 3, "name": "Ansiedad, Depresión e Insomnio", "item": "https://internistamedellin.com/servicios/consulta-medicina-interna/enfermedades-psiquiatricas" }
    ]
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": "Tratamiento de Enfermedades Psiquiátricas",
    "description": "Manejo integral de trastornos del sueño, ansiedad, depresión y trastornos alimentarios.",
    "url": "https://internistamedellin.com/servicios/consulta-medicina-interna/enfermedades-psiquiatricas",
    "provider": { "@type": "MedicalBusiness", "name": "Dr. Willmer Obregón - Medicina Interna", "url": "https://internistamedellin.com" },
    "procedureType": "Tratamiento médico",
    "bodyLocation": "Sistema nervioso"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="bg-[#F8FAFC]">
      <JsonLd id="breadcrumb-schema" data={breadcrumbSchema} />
      <JsonLd id="procedure-schema" data={procedureSchema} />
      <JsonLd id="faq-schema" data={faqSchema} />
      <div className="container pt-16 pb-16 md:pt-24">
        <header className="mb-12">
          <p className="text-sm font-semibold text-[#1080A0] uppercase tracking-wider mb-2">Medicina Interna</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] leading-tight mb-6">
            Tratamiento de Ansiedad y Depresión en Medellín
          </h1>
          <p className="text-lg text-[#475569] leading-relaxed">
            Abordamos de manera especializada los trastornos de ansiedad, depresión, problemas del sueño y trastornos de la conducta alimentaria, mediante una evaluación clínica completa y un plan de tratamiento personalizado.
          </p>
        </header>

        <figure className="relative mb-12 h-[300px] overflow-hidden rounded-[2rem] border-2 border-[#E2E8F0] bg-white/70 shadow-sm md:h-[450px]">
          <Image
            src="/Enfermedades-psiquiatricas.jpg"
            alt="Tratamiento de ansiedad, depresión y trastornos del sueño en Medellín - Dr. Willmer Obregón"
            fill
            className="object-cover object-center"
            sizes="100vw"
            loading="lazy"
          />
        </figure>

        {/* Benefits Section */}
        <ServiceBenefits benefits={benefits} />

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="rounded-[2rem] border-2 border-[#E2E8F0] bg-white/70 p-8 md:p-10 shadow-sm backdrop-blur-md">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-6 leading-snug">
              Atención integral de trastornos psiquiátricos y del sueño
            </h2>
            <p className="text-[#475569] leading-relaxed mb-8">
              El Dr. Willmer Obregón ofrece evaluación y tratamiento de trastornos del sueño, ansiedad, depresión y trastornos de la alimentación desde una perspectiva médica integral, considerando factores físicos y emocionales que afectan tu bienestar.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">Condiciones que tratamos</h3>
            <div className="rounded-2xl bg-gradient-to-br from-[#E1F1F6] to-[#F8FAFC] p-6 mb-10 border border-[#E2E8F0]">
              <ul className="space-y-3">
                {conditions.map((condition, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                    <span className="text-[#0F172A]">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">¿Por qué consultar con un médico internista por ansiedad, depresión o insomnio?</h3>
            <div className="text-[#475569] space-y-4 mb-10 leading-relaxed">
              <p>
                Muchas alteraciones médicas generan o agravan síntomas emocionales y del sueño. Problemas de tiroides (como el hipotiroidismo), anemia, déficit de vitamina B12 o ferritina, desbalances metabólicos, apnea obstructiva del sueño y efectos secundarios de medicamentos pueden manifestarse con fatiga persistente, palpitaciones, nerviosismo, ánimo bajo o dificultad para dormir.
              </p>
              <p>
                En medicina interna evaluamos tu cuadro completo —físico y emocional— para no pasar por alto causas orgánicas tratables, coordinar el manejo con psicología o psiquiatría cuando hace falta y cuidar tu salud cardiometabólica al mismo tiempo.
              </p>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">¿Cuándo conviene agendar una valoración?</h3>
            <div className="rounded-2xl bg-gradient-to-br from-[#E1F1F6] to-[#F8FAFC] p-6 mb-10 border border-[#E2E8F0]">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Insomnio o descanso no reparador</p>
                    <p className="text-sm text-[#475569] mt-1">Dificultad frecuente para conciliar el sueño, despertares nocturnos o somnolencia excesiva durante el día</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Sospecha de apnea del sueño</p>
                    <p className="text-sm text-[#475569] mt-1">Ronquidos intensos, pausas respiratorias al dormir, despertar con sensación de ahogo o dolor de cabeza matutino</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Ansiedad o decaimiento persistente</p>
                    <p className="text-sm text-[#475569] mt-1">Preocupación constante, opresión en el pecho, pérdida de interés o cansancio que interfiere con tu trabajo y vida diaria</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Señales de atención inmediata</p>
                    <p className="text-sm text-[#475569] mt-1">Si existen pensamientos de autolesión o riesgo agudo, acude de inmediato a un servicio de urgencias o línea de crisis</p>
                  </div>
                </li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">Exámenes solicitados según caso</h3>
            <div className="space-y-6 mb-10">
              <div className="rounded-2xl border border-[#E2E8F0] p-6 bg-white/50">
                <h4 className="font-semibold text-[#0F172A] mb-3">Panel base sugerido</h4>
                <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
                  <li>Hemograma (descartar anemia como causa de fatiga/depresión)</li>
                  <li>TSH (descartar disfunción tiroidea)</li>
                  <li>Ferritina y vitamina B12 (si fatiga, parestesias, síndrome de piernas inquietas)</li>
                  <li>Glicemia/HbA1c y perfil lipídico (si comorbilidad cardiometabólica)</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] p-6 bg-white/50">
                <h4 className="font-semibold text-[#0F172A] mb-3">Exámenes según síntomas y comorbilidades</h4>
                <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
                  <li>Polisomnografía o poligrafía respiratoria domiciliaria (si sospecha apnea obstructiva)</li>
                  <li>Oximetría nocturna (seleccionada según caso)</li>
                  <li>Perfil metabólico completo si hay obesidad/hipertensión/diabetes asociada</li>
                  <li>Evaluación psiquiátrica/psicológica especializada (trastornos complejos o refractarios)</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">Tratamientos más comunes según diagnóstico</h3>
            <div className="rounded-2xl bg-gradient-to-br from-[#E1F1F6] to-[#F8FAFC] p-6 mb-10 border border-[#E2E8F0]">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Insomnio</p>
                    <p className="text-sm text-[#475569] mt-1">CBT-I (terapia cognitivo-conductual) como primera línea, higiene del sueño, farmacoterapia corta plazo cuando esté indicada, individualizando riesgo</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Apnea obstructiva del sueño</p>
                    <p className="text-sm text-[#475569] mt-1">Pérdida de peso, CPAP/autoPAP, dispositivos de avance mandibular en casos seleccionados, manejo de rinitis/obstrucción nasal, coordinación con neumología/otorrino</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Ansiedad y depresión</p>
                    <p className="text-sm text-[#475569] mt-1">Psicoterapia basada en evidencia (TCC), ISRS/IRSN cuando indicado, manejo de comorbilidades médicas, seguimiento de respuesta y efectos adversos</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Trastornos de la alimentación</p>
                    <p className="text-sm text-[#475569] mt-1">Enfoque multidisciplinario (nutrición + salud mental + medicina interna), tamizaje de complicaciones médicas y evaluación de riesgo</p>
                  </div>
                </li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-6">¿Qué incluye tu consulta?</h3>
            <div className="rounded-2xl bg-gradient-to-br from-[#E1F1F6] to-[#F8FAFC] p-6 mb-10 border border-[#E2E8F0]">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Historia clínica enfocada</p>
                    <p className="text-sm text-[#475569] mt-1">Evaluación del inicio, duración, síntomas específicos, funcionalidad, consumo de sustancias, medicamentos e historia médica relevante</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Tamizaje estructurado</p>
                    <p className="text-sm text-[#475569] mt-1">Aplicación de escalas validadas (PHQ-9, GAD-7, ISI, STOP-BANG) para cuantificar severidad y monitorear evolución</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Evaluación de riesgo</p>
                    <p className="text-sm text-[#475569] mt-1">Cribado de ideación suicida, abuso de sustancias, somnolencia diurna y otros riesgos importantes para tu seguridad</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Descarte de causas orgánicas</p>
                    <p className="text-sm text-[#475569] mt-1">Examen físico completo y solicitud de exámenes de laboratorio para descartar condiciones médicas subyacentes</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Plan escalonado personalizado</p>
                    <p className="text-sm text-[#475569] mt-1">Propuesta de tratamiento que prioriza intervenciones conductuales, con medicación y especialistas según severidad y necesidad</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Coordinación multidisciplinaria</p>
                    <p className="text-sm text-[#475569] mt-1">Referencia a psiquiatría, psicología, neumología u otros especialistas cuando sea necesario para tu bienestar integral</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1080A0] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Seguimiento cercano</p>
                    <p className="text-sm text-[#475569] mt-1">Monitoreo regular de evolución, ajuste de tratamiento según respuesta, y evaluación de efectos adversos o complicaciones</p>
                  </div>
                </li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-4">Enfoque médico-integral para tu bienestar</h3>
            <p className="text-[#475569] leading-relaxed mb-12">
              El objetivo de la consulta es darte un diagnóstico claro que integre tu salud física y emocional: descartar causas médicas tratables, medir la severidad de tus síntomas y acompañarte con un plan realista y seguimiento cercano.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-6">Preguntas frecuentes</h3>
            <div className="mb-10">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-b-2 border-[#E2E8F0]">
                    <AccordionTrigger className="text-left font-medium text-[#1E293B] hover:text-[#1080A0] hover:no-underline py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#475569] leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <RelatedServices services={[
              { title: "Manejo de Dolor Crónico", href: "/servicios/consulta-medicina-interna/manejo-avanzado-dolor", description: "Fibromialgia y dolor crónico" },
              { title: "Enfermedades Endocrinas", href: "/servicios/consulta-medicina-interna/enfermedades-endocrinas", description: "Tiroides y metabolismo" },
              { title: "Enfermedades Gastrointestinales", href: "/servicios/consulta-medicina-interna/enfermedades-gastrointestinales", description: "Colon irritable y gastritis" },
            ]} />
            <MedicalDisclaimer />
          </article>

          <aside className="space-y-6">
            <section className="rounded-[2rem] border-2 border-[#E2E8F0] bg-white/70 p-8 shadow-sm">
              <h4 className="text-xl font-bold text-[#0F172A] mb-6">Contáctanos</h4>
              <div className="space-y-3 mb-8">
                <a
                  href={getWhatsAppLink(0)}
                  className="flex items-center justify-center gap-2 w-full rounded-2xl bg-gradient-to-r from-[#187495] via-[#11A9D0] to-[#187495] py-4 px-6 text-sm font-bold text-white shadow-md hover:opacity-90 transition-opacity"
                >
                  <MessageSquare className="h-5 w-5" />
                  Agendar por WhatsApp
                </a>
                <a
                  href="tel:+573009895852"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#E7F5F9] py-4 px-6 text-sm font-bold text-[#0F172A] hover:bg-[#D9EDF3] transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  Llamar por teléfono
                </a>
                <a
                  href="mailto:consulta@internistamedellin.com"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl border-2 border-[#E2E8F0] bg-white/80 backdrop-blur-sm py-4 px-6 text-sm font-bold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  Enviar correo
                </a>
              </div>

              <div className="rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC]/60 p-6 mb-6">
                <p className="font-bold text-[#0F172A] mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#1080A0]" />
                  Ubicación
                </p>
                <a
                  href="https://maps.app.goo.gl/ATcuaGZM9YdvY7kFA"
                  className="text-sm text-[#475569] leading-relaxed hover:text-[#1080A0] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Biencrecer Cra 81 #27-17 Consultorio 1, Belén La Palma, Medellín, Antioquia
                </a>
              </div>

              <div className="flex gap-3 text-sm text-[#475569]">
                <Clock className="h-5 w-5 flex-shrink-0 text-[#1080A0]" />
                <div className="space-y-1">
                  <p>Lunes a viernes: 8am a 5pm</p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <CtaBanner />
    </div>
  );
};

export default EnfermedadesPsiquiatricasPage;