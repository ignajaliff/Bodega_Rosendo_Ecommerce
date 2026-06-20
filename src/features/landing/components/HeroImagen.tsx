import Image from "next/image";

// Imagen de fondo del Hero, fija. Más clara que el resto del fondo (brillo
// realzado).

export function HeroImagen() {
  return (
    <Image
      src="/hero-jinete.jpg"
      alt="Jinete criollo a caballo al pie de la Cordillera de los Andes"
      fill
      priority
      quality={90}
      sizes="100vw"
      className="absolute inset-0 -z-10 object-cover object-[70%_center] brightness-110"
    />
  );
}
