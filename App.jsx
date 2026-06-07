import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [profile, setProfile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/profile",
        {
          name,
          bio,
          image,
        }
      );

      setProfile(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>✨ User Profile Card Generator</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Enter Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">
          Generate Card
        </button>
      </form>

      {profile && (
        <div className="card">
          <img
            src={profile.image}
            alt="Profile"
          />

          <h2>{profile.name}</h2>

          <p>{profile.bio}</p>
        </div>
      )}
    </div>
  );
}

export default App;