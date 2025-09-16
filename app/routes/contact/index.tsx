const ContactPage = () => {
  return (
    <div className='max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900 rounded-lg'>
      <h2 className='text-3xl font-bold text-white mb-8 text-center'>
        📬Contact Me
      </h2>
      <form className='space-y-6'>
        <div className=''>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-300'
          >
            Full Name
          </label>
          <input
            type='text'
            className='w-full mt-1 px-4 py-2 border border-ggray-700 rounded-lg bg-gray-800 text-gray-100'
            id='name'
            name='name'
          />
        </div>
        <div className=''>
          <label
            htmlFor='email'
            className='block text-sm font-medium text-gray-300'
          >
            Email
          </label>
          <input
            type='email'
            className='w-full mt-1 px-4 py-2 border border-ggray-700 rounded-lg bg-gray-800 text-gray-100'
            id='email'
            name='email'
          />
        </div>
        <div className=''>
          <label
            htmlFor='subject'
            className='block text-sm font-medium text-gray-300'
          >
            Subject:
          </label>
          <input
            type='text'
            className='w-full mt-1 px-4 py-2 border border-ggray-700 rounded-lg bg-gray-800 text-gray-100'
            id='subject'
            name='subject'
          />
        </div>
        <div className=''>
          <label
            htmlFor='message'
            className='block text-sm font-medium text-gray-300'
          >
            Message:
          </label>
          <textarea
            className='w-full mt-1 px-4 py-2 border border-ggray-700 rounded-lg bg-gray-800 text-gray-100'
            id='message'
            name='message'
          />
        </div>
        <button className='w-full bg-blue-600 text-white py-2 rounded-lg bg-blue-600 hover:bg-blue-700 cursor-pointer'>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
