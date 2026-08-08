import React, { useState } from "react";
import "./../styles/App.css";

const states = [
  {
    name: "Madhya Pradesh",
    description:
      "Madhya Pradesh, a large state in central India, retains landmarks from eras throughout Indian history.",
    city: [
      {
        name: "Indore",
        description:
          "Indore is a city in west-central India. It is known for the 7-story Rajwada Palace and the Lal Baag Palace.",
        landmarks: [
          {
            name: "Mhow",
            description:
              "Dr. Ambedkar Nagar, commonly known as Mhow, is a cantonment in the Indore district in Madhya Pradesh.",
          },
          {
            name: "Dewas",
            description:
              "Dewas is a city in the Malwa region of the Indian state of Madhya Pradesh.",
          },
        ],
      },
      {
        name: "Bhopal",
        description:
          "Bhopal is a city in the central Indian state of Madhya Pradesh. It has Upper Lake and Lower Lake.",
        landmarks: [
          {
            name: "MANIT",
            description:
              "Maulana Azad National Institute of Technology Bhopal is a public technical university.",
          },
          {
            name: "Berasia",
            description:
              "Berasia is a landmark and a nagar palika in Bhopal district in Madhya Pradesh.",
          },
        ],
      },
      {
        name: "Gwalior",
        description:
          "Gwalior is a city in Madhya Pradesh known for palaces, temples and the Sas Bahu Ka Mandir.",
        landmarks: [
          {
            name: "Ajaypur",
            description: "Little less known city Ajaypur.",
          },
        ],
      },
    ],
  },
  {
    name: "Jharkhand",
    description:
      "Jharkhand is a state in eastern India known for waterfalls, Jain temples, elephants and tigers.",
    city: [
      {
        name: "Dhanbad",
        description:
          "Dhanbad is the second-most populated city in the Indian state of Jharkhand.",
        landmarks: [
          {
            name: "IIT(ISM) Dhanbad",
            description:
              "Indian Institute of Technology Dhanbad is a public technical and research university.",
          },
          {
            name: "Hirapur",
            description:
              "Hirapur is a census landmark in Balaghat district in Madhya Pradesh.",
          },
        ],
      },
      {
        name: "Wasseypur",
        description:
          "Wasseypur is a neighbourhood in the city of Dhanbad in Jharkhand.",
        landmarks: [
          {
            name: "Pandey muhalla",
            description:
              "Located behind the Dhanbad junction and is a must visit place.",
          },
          {
            name: "MPI Hall",
            description: "Space for everyone.",
          },
        ],
      },
      {
        name: "Hazaribagh",
        description:
          "Hazaribagh is a city and municipal corporation in Jharkhand.",
        landmarks: [
          {
            name: "Shaheed Nirmal Mahto Park",
            description: "Famous for its giant dinosaur structure.",
          },
          {
            name: "Gandhi Maidan",
            description: "Ideal for conducting major events.",
          },
        ],
      },
    ],
  },
  {
    name: "Assam",
    description:
      "Assam is a state in northeastern India known for wildlife, archeological sites and tea plantations.",
    city: [
      {
        name: "Guwhati",
        description:
          "Guwahati is a sprawling city beside the Brahmaputra River in Assam.",
        landmarks: [
          {
            name: "Ganesh Guri",
            description: "Famous because of PVR city center.",
          },
          {
            name: "Kalyani Nagar",
            description: "Located near famous Lakshmi Nagar.",
          },
        ],
      },
      {
        name: "dimapur",
        description:
          "Dimapur is a city in Nagaland and the most populous city of the state.",
        landmarks: [
          {
            name: "City Tower",
            description: "Giant tower standing by the road since history.",
          },
          {
            name: "Sunday Market",
            description: "Famous for its weekend sale on all items.",
          },
        ],
      },
      {
        name: "Tezpur",
        description:
          "Tezpur is a city located on the banks of the Brahmaputra River in Assam.",
        landmarks: [
          {
            name: "Bamuni Hills",
            description: "Best location for photoshoots.",
          },
          {
            name: "Bhujkhowa Bazar",
            description: "Central market for Tezpur.",
          },
        ],
      },
    ],
  },
  {
    name: "Bihar",
    description:
      "Bihar is a state in East India, bordering Nepal and divided by the River Ganges.",
    city: [
      {
        name: "Patna",
        description:
          "Patna is an ancient city that sprawls along the south bank of the Ganges River.",
        landmarks: [
          {
            name: "Sonpur",
            description:
              "Sonpur is a city in Bihar situated on the banks of the River Gandak and Ganges.",
          },
          {
            name: "Maner",
            description:
              "Maner Sharif lies west of Patna on National Highway 30.",
          },
        ],
      },
      {
        name: "Gaya",
        description:
          "Gaya is a holy city beside the Falgu River in the northeast Indian state of Bihar.",
        landmarks: [
          {
            name: "Bakraur",
            description:
              "Bakraur is a village located slightly east of Bodh Gaya.",
          },
          {
            name: "Barachatti",
            description:
              "Barachatti is a block in the Gaya district of Bihar.",
          },
        ],
      },
      {
        name: "Darbhanga",
        description:
          "Darbhanga is a city and municipal corporation in the Indian state of Bihar.",
        landmarks: [
          {
            name: "Singhwara",
            description: "Famous for its groundnut market.",
          },
          {
            name: "Jale",
            description: "Famous for its roasted seeds market.",
          },
        ],
      },
    ],
  },
];

function App() {
  const [stateIndex, setStateIndex] = useState(0);
  const [cityIndex, setCityIndex] = useState(0);
  const [landmarkIndex, setLandmarkIndex] = useState(0);

  const selectedState = states[stateIndex];
  const selectedCity = selectedState.city[cityIndex];
  const selectedLandmark = selectedCity.landmarks[landmarkIndex];

  const handleStateChange = (event) => {
    setStateIndex(Number(event.target.value));
    setCityIndex(0);
    setLandmarkIndex(0);
  };

  const handleCityChange = (event) => {
    setCityIndex(Number(event.target.value));
    setLandmarkIndex(0);
  };

  const handleLandmarkChange = (event) => {
    setLandmarkIndex(Number(event.target.value));
  };

  return (
    <div id="main">
      <label htmlFor="state">State</label>

      <select id="state" value={stateIndex} onChange={handleStateChange}>
        {states.map((state, index) => (
          <option key={state.name} value={index}>
            {state.name}
          </option>
        ))}
      </select>

      <div id="state-name">{selectedState.name}</div>
      <div id="state-description">{selectedState.description}</div>

      <label htmlFor="city">City</label>

      <select id="city" value={cityIndex} onChange={handleCityChange}>
        {selectedState.city.map((city, index) => (
          <option key={city.name} value={index}>
            {city.name}
          </option>
        ))}
      </select>

      <div id="city-name">{selectedCity.name}</div>
      <div id="city-description">{selectedCity.description}</div>

      <label htmlFor="landmark">Landmark</label>

      <select
        id="landmark"
        value={landmarkIndex}
        onChange={handleLandmarkChange}
      >
        {selectedCity.landmarks.map((landmark, index) => (
          <option key={landmark.name} value={index}>
            {landmark.name}
          </option>
        ))}
      </select>

      <div id="landmark-name">{selectedLandmark.name}</div>
      <div id="landmark-description">{selectedLandmark.description}</div>
    </div>
  );
}

export default App;