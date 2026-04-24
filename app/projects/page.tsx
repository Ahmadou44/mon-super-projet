import Image from 'next/image';

export default function Projects() {
  const projects = [
    {
      title: 'Projet 1',
      description: 'Description du projet 1.',
      image: '/project1.jpg',
    },
    {
      title: 'Projet 2',
      description: 'Description du projet 2.',
      image: '/project2.jpg',
    },
    // Ajoutez plus de projets ici
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Mes Projets</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-4 dark:bg-gray-800">
            <Image
              src={project.image}
              alt={project.title}
              width={300}
              height={200}
              className="rounded-lg mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}