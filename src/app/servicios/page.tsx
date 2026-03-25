import { Metadata } from "next";
import { ServiciosList } from "@/components/sections/ServiciosList";
import { getAllServices } from "@/lib/data/servicios";

export const metadata: Metadata = {
    title: "Servicios | Estimulación Temprana, Fisioterapia y Psicología en Quito",
    description: "Catálogo completo de servicios en Centro AYRE Quito: Psicología infantil y adultos, Fisioterapia pediátrica, Estimulación Temprana, Tareas Dirigidas e Hidroterapia.",
    openGraph: {
        title: "Terapias y Programas | Centro AYRE Quito",
        description: "Encuentra el acompañamiento ideal. Servicios de salud y desarrollo infantil diseñados para brindar respuestas específicas a necesidades reales.",
        url: "/servicios",
    }
};

export default function ServiciosPage() {
    // Obtenemos todos los servicios desde nuestra base de datos centralizada
    const services = getAllServices();

    return (
        <main className="pt-24 min-h-screen bg-stone-50">
            {/* 
              Renderizamos el componente cliente interactivo, 
              pasándole los datos como props iniciales (SSR amigable).
            */}
            <ServiciosList initialServices={services} />
        </main>
    );
}
