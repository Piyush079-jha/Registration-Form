import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    country: "",
    skills: [],
    comments: "",
  });

  function changeHandler(event) {
    const { name, value, type, checked } = event.target;

    if (type === "checkbox" && name === "skills") {
      setFormData((prev) => {
        if (checked) {
          return { ...prev, skills: [...prev.skills, value] };
        } else {
          return {
            ...prev,
            skills: prev.skills.filter((skill) => skill !== value),
          };
        }
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("Form submitted:", formData);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
        <form
          onSubmit={submitHandler}
          className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full lg:w-2/3 space-y-6"
        >
          <h2 className="text-3xl font-bold text-center text-indigo-400">
            Registration Form
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="firstName" className="mb-1 text-sm">
                First Name
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                name="firstName"
                id="firstName"
                value={formData.firstName}
                onChange={changeHandler}
                className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="lastName" className="mb-1 text-sm">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter last name"
                name="lastName"
                id="lastName"
                value={formData.lastName}
                onChange={changeHandler}
                className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="mb-1 text-sm">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              id="email"
              value={formData.email}
              onChange={changeHandler}
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="mb-1 text-sm">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              name="password"
              id="password"
              value={formData.password}
              onChange={changeHandler}
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="mb-1 text-sm">
              Phone
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              name="phone"
              id="phone"
              value={formData.phone}
              onChange={changeHandler}
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm">Gender</legend>
            <div className="flex gap-6">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={changeHandler}
                  className="mr-1"
                />
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={changeHandler}
                  className="mr-1"
                />
                Female
              </label>
            </div>
          </fieldset>

          <div className="flex flex-col">
            <label htmlFor="country" className="mb-1 text-sm">
              Country
            </label>
            <select
              name="country"
              id="country"
              value={formData.country}
              onChange={changeHandler}
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="Germany">Germany</option>
              <option value="Japan">Japan</option>
            </select>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm">Skills</legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {["React", "Node.js", "Python", "Java"].map((skill) => (
                <label key={skill} className="flex items-center">
                  <input
                    type="checkbox"
                    name="skills"
                    value={skill}
                    checked={formData.skills.includes(skill)}
                    onChange={changeHandler}
                    className="mr-2"
                  />
                  {skill}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col">
            <label htmlFor="comments" className="mb-1 text-sm">
              Comments
            </label>
            <textarea
              name="comments"
              id="comments"
              placeholder="Enter your comments"
              value={formData.comments}
              onChange={changeHandler}
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold shadow-md transition duration-300"
          >
            Submit
          </button>
        </form>
        {/* Added live preview where the user can see what they have filled in real time */}

        <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl w-full lg:w-1/3">
          <h3 className="text-xl font-semibold text-indigo-400 mb-4">
            Live Preview
          </h3>
          <p>
            <span className="font-semibold">Name:</span> {formData.firstName}{" "}
            {formData.lastName}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {formData.email}
          </p>
          {/* <p>
            <span className="font-semibold">Password:</span> {formData.password}
          </p> */}
          <p>
            <span className="font-semibold">Phone:</span> {formData.phone}
          </p>
          <p>
            <span className="font-semibold">Gender:</span> {formData.gender}
          </p>
          <p>
            <span className="font-semibold">Country:</span> {formData.country}
          </p>
          <p>
            <span className="font-semibold">Skills:</span>{" "}
            {formData.skills.join(", ")}
          </p>
          <p>
            <span className="font-semibold">Comments:</span> {formData.comments}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
