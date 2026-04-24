import Image from 'next/image';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold mb-4">Bienvenue sur mon Portfolio</h1>
        <p className="text-lg mb-8">Découvrez mes projets et compétences en développement.</p>
        <Image
          src="/profile.jpg" // Assurez-vous d'avoir une image profile.jpg dans public/
          alt="Ma photo de profil"
          width={200}
          height={200}
          className="rounded-full mx-auto mb-8"
        />
        <p className="text-base">
          Je suis un développeur passionné par la création d'applications web modernes.
        </p>
      </section>
    </div>
  );
}
