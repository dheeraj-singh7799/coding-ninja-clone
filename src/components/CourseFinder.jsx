import { useState } from 'react';

export default function CourseFinder() {
  const [formData, setFormData] = useState({
    experience: '',
    interest: '',
    name: '',
    phone: '',
    email: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = () => {
    if (formData.name && formData.email) setFormSubmitted(true);
  };

  return (
    <section className="py-16 bg-gray-50" id="courses">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white">
          <h2 className="text-2xl font-bold">Let's find the right course for you</h2>
        </div>

        {!formSubmitted ? (
          <div className="p-8 grid sm:grid-cols-2 gap-5">
            
            <select
              className="border p-3 rounded"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            >
              <option value="">Select Experience</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
            </select>

            <select
              className="border p-3 rounded"
              value={formData.interest}
              onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
            >
              <option value="">Select Interest</option>
              <option value="web">Web Development</option>
              <option value="ai">AI/ML</option>
            </select>

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />

            <input
              type="text"
              placeholder="Phone"
              className="border p-3 rounded"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />

            <input
              type="email"
              placeholder="Email"
              className="border p-3 rounded col-span-2"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />

            <button
              onClick={handleFormSubmit}
              className="col-span-2 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded font-semibold"
            >
              Find My Course
            </button>
          </div>
        ) : (
          <div className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">
              🎉 Hey {formData.name}! We've found your course!
            </h2>
            <p className="text-gray-600">
              Based on your interest, we recommend exploring our top programs.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}