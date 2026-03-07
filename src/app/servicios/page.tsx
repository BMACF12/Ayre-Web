import { Metadata } from "next";
import { ServiciosList } from "@/components/sections/ServiciosList";
import { getAllServices } from "@/lib/data/servicios";

export const metadata: Metadata = {
    title: "Servicios | Centro AYRE",
    description: "Explora nuestro catálogo completo de servicios: Psicología, Fisioterapia, Estimulación Temprana, Tareas Dirigidas y más.",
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
