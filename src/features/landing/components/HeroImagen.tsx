import Image from "next/image";

// Imagen de fondo del Hero, fija. Más clara que el resto del fondo (brillo
// realzado).

export function HeroImagen() {
  return (
    <Image
      src="/hero-gaucho-vinedo.jpg"
      alt="Gaucho en el viñedo al pie de la Cordillera de los Andes"
      fill
      priority
      quality={90}
      sizes="100vw"
      className="absolute inset-0 -z-10 object-cover object-[20%_center] brightness-110 sm:object-[35%_center]"
    />
  );
}
