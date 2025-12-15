import {useState} from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 20px",
    cursor: "pointer",
  },
  qrContainer: {
    marginTop: "20px",
    textAlign: "center",
  },
};

const SimpleQRGenerator: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [qrValue, setQrValue] = useState<string>("");

  const handleGenerate = () => {
    if (!inputValue.trim()) return;
    setQrValue(inputValue);
  };

  return (
    <>
      <div style={styles.container}>
            <h2>QR Code Generator</h2>

            <input
              type="text"
              placeholder="Enter text or URL"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              style={styles.input}
            />

            <button onClick={handleGenerate} style={styles.button}>
              Generate QR
            </button>

            {qrValue && (
              <div style={styles.qrContainer}>
                <QRCodeCanvas value={qrValue} size={200} />
                <p>QR Value: {qrValue}</p>
              </div>
            )}
        </div>
    </>
  )
}



export default SimpleQRGenerator;
