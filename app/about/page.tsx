import Image from 'next/image';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold mb-4">À propos de moi</h1>
        <Image
          src="/profile.jpg"
          alt="Ma photo de profil"
          width={150}
          height={150}
          className="rounded-full mx-auto mb-6"
        />
        <p className="text-lg mb-6">
          Je suis un développeur web full-stack avec une passion pour la création d'expériences utilisateur exceptionnelles.
        </p>
        <p className="text-base">
          Avec plusieurs années d'expérience, j'ai travaillé sur divers projets utilisant des technologies modernes comme React, Next.js, Node.js et plus encore.
        </p>
      </section>
    </div>
  );
}