import { useState } from "react";
import { Button, Modal } from "react-bootstrap";

const PackageCard = ({
  name,
  command,
  description,
  category,
  setup,
}) => {
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText(command);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <>
      <div className="package-card">

        <div className="package-header">
          <span className="package-category">
            {category}
          </span>
        </div>

        <h3>{name}</h3>

        <p className="package-description">
          {description}
        </p>

        <code>{command}</code>

        <div className="package-buttons">

          <Button
            variant="primary"
            onClick={copyCommand}
          >
            {copied ? "Copied! ✅" : "Copy"}
          </Button>

          {setup && (
            <Button
              variant="outline-info"
              onClick={() => setShowModal(true)}
            >
              Setup
            </Button>
          )}

        </div>

      </div>

      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {name} Setup
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <pre className="setup-content">
            {setup}
          </pre>

        </Modal.Body>

      </Modal>
    </>
  );
};

export default PackageCard;