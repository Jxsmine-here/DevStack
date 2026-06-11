import { useState } from "react";
import { FaCode } from "react-icons/fa";
import PackageCard from "../components/PackageCard";
import SearchBar from "../components/SearchBar";

import packages from "../data/Package";

const Home = () => {
  const [search, setSearch] = useState("");

  const filteredPackages = packages.filter((pkg) =>
    pkg.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-5">
      <div className="hero-section">
        <FaCode className="hero-icon" style={{height: "50px",width: "50px"}} />
        <h1 className="hero-title">DevStack</h1>

        <p className="hero-subtitle">Install. Configure. Build.</p>

        <p className="hero-description">
          The fastest way to find React packages, installation commands, setup
          guides, and developer tools.
        </p>
      </div>
      <SearchBar search={search} setSearch={setSearch} />

      <div className="row">
        {filteredPackages.map((pkg) => (
          <div className="col-md-4 mb-4" key={pkg.id}>
            <PackageCard
              name={pkg.name}
              command={pkg.command}
              description={pkg.description}
              category={pkg.category}
              setup={pkg.setup}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
