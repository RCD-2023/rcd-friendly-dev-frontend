import { li } from 'framer-motion/client';

const AboutPage = () => {
  const usedTech = [
    'React',
    'Next.js',
    'Vue',
    'Tailwind CSS',
    'Node.js',
    'Laravel',
    'Prisma',
    'MongoDB',
    'PostgreSQL',
    'Appwrite',
    'Docker',
  ];
  return (
    <div className='max-w-5xl mx-auto px-6 py-16 bg-gray-900'>
      <div className='flex flex-col items-center md:flex-row md:items-start gap-10 mb-12'>
        <img
          src='/images/profile.jpg'
          alt='profile'
          className='w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md'
        />
        <div>
          <h1 className='text-3xl font-bold text-white mb-2'>
            👋🏻 Hey, I'm Brad!
          </h1>
          <p className='text-gray-300 text-lg'>
            I'm a passionate web developer and content creator who loves
            building friendly digital experiences and helping others grow into
            confident, modern developers.
          </p>
        </div>
      </div>
      {/* Bio section */}
      <div className='mb-12'>
        <h2 className='text-2xl font-bold text-white mb-2'>My Mission</h2>
        <p className='text-gray-300 leading-6'>
          After turning my life around, I made it my mission to share what I’ve
          learned with others — not just about code, but about building a life
          you’re proud of. Through tutorials, courses, and real-world projects,
          I aim to make development accessible, friendly, and something you look
          forward to each day.
        </p>
      </div>
      {/* Tech Stack */}
      <h2 className='text-2xl font-semibold text-white mb-4'>🚀 Tech I Use</h2>
      <ul className='flex flex-wrap gap-4 text-sm text-gray-300'>
        {usedTech.map((tech) => (
          <li key={tech} className='bg-gray-700 px-3 py-1 rounded-md'>
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
