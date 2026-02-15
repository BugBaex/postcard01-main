import { ReactSketchCanvas } from "react-sketch-canvas";
import { useEffect, useRef, useState } from "react";
import "./CanvasSketch.css";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Overlay0 from "./Overlay0.png";
import Back0 from "./Back0.jpg";
import Front0 from "./Front0.jpg";
import { FiUpload, FiEdit2, FiRotateCcw, FiRotateCw, FiTrash2, FiRefreshCw, FiRepeat, FiEye, FiX, FiDownload } from "react-icons/fi";
import { FaEraser } from "react-icons/fa";

// import "./palate.scss"
const CanvasSketch = () => {
  const templates = [
    Overlay0,
    Overlay0,
    Overlay0,
    Overlay0,];
  const canvasRef = useRef(null);
  const [eraseMode, setEraseMode] = useState(false);
  const [strokeColor, setStrokeColor] = useState("#000000");
  const [backgroundImage, setBackgroundImage] = useState(
    Back0
  );
  const [isFlipped, setIsFlipped] = useState(false);
  const [text, setText] = useState("");
  const [fonts, setFonts] = useState([]);
  const [font, setFont] = useState("Arial");
  const [fontColor, setFontColor] = useState("#000000");
  const [preview, setPreview] = useState(false);
  const [image, setImage] = useState(Overlay0); 
  const [imageURL, setImageURL] = useState(null);
  useEffect(() => {
    const fetchFonts = async () => {
      try {
        const apiKey = "AIzaSyBdLaiQ5VGPA6xLCcCWG66F1dQgh69UwTE";
        const response = await axios.get(
          `https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}`
        );
        const filteredFonts = response.data.items.filter(
          (font) => font.category === "sans-serif"
        );
        setFonts(filteredFonts);
      } catch (error) {
        console.log("error", error);
      }
    };
    fetchFonts();
  }, []);
  const handleShowPreview = async (show) => { 
    if (!show) {
      setPreview(false);
      return;
    }
  
    const canvas = canvasRef.current;
    if (!canvas) {
      console.error("Canvas reference is not available.");
      return;
    }
  
    try {
      const sketchDataURL = await canvas.exportImage("png");
      const mergedCanvas = document.createElement("canvas");
      const ctx = mergedCanvas.getContext("2d");
  
      if (!ctx) {
        console.error("Canvas context is not available.");
        return;
      }
  
      mergedCanvas.width = 1200;
      mergedCanvas.height = 1200;
  
      // Load images
      const bgImage = new Image();
      const postcardBg = new Image();
      const sketchImage = new Image();
  
      bgImage.crossOrigin = "anonymous";
      bgImage.src = image;
      
      postcardBg.crossOrigin = "anonymous";
      postcardBg.src = Front0;

      sketchImage.src = sketchDataURL;
  
      const loadImage = (img) => new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
  
      try {
        await Promise.all([loadImage(bgImage), loadImage(postcardBg), loadImage(sketchImage)]);
  
        // Draw images in correct order
        ctx.drawImage(sketchImage, 77, 223, 704, 440); //  Background template
        ctx.drawImage(postcardBg, 409, 534, 704, 440);
        ctx.drawImage(bgImage, 0, 0, 1200, 1200); //

         // Postcard background
         // Sketch
  
        // Draw text
        ctx.font = `20px ${font}`;
        ctx.fillStyle = fontColor;
        ctx.fillText(text, 450, 600);
  
        const finalImage = mergedCanvas.toDataURL("image/png");
        setImageURL(finalImage);
        setPreview(true);
      } catch (error) {
        console.error("Error loading images:", error);
      }
    } catch (error) {
      console.error("Error exporting canvas:", error);
    }
  };

  // const handleDownload = () => {
  //   console.log("Downloading...");
  //   // Implement download logic
  // };

  // Handle background image upload and resize to fit canvas
  const handleBackgroundImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // Create canvas to resize image
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Set canvas dimensions to match the sketch canvas (700x440)
          canvas.width = 700;
          canvas.height = 440;
          
          // Calculate scaling to cover entire canvas while maintaining aspect ratio
          const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
          const scaledWidth = img.width * scale;
          const scaledHeight = img.height * scale;
          
          // Center the image
          const x = (canvas.width - scaledWidth) / 2;
          const y = (canvas.height - scaledHeight) / 2;
          
          // Draw image with cover fit
          ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
          
          // Convert to data URL and set as background
          const resizedImage = canvas.toDataURL('image/jpeg', 0.9);
          setBackgroundImage(resizedImage);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTemplateClick = (template) => {
    setImage(template);
  };
  const sliderSettings = {
    centerMode: true,
    centerPadding: "60px",
    slidesToShow: 3,
    infinite: true,
    speed: 500,
    arrows: true,
    dots: true,
  };

  const handleEraserClick = () => {
    setEraseMode(true);
    canvasRef.current?.eraseMode(true);
  };

  const handleStrokeColorChange = (event) => {
    setStrokeColor(event.target.value);
  };

  const handlePenClick = () => {
    setEraseMode(false);
    canvasRef.current?.eraseMode(false);
  };

  const handleUndoClick = () => {
    canvasRef.current?.undo();
  };

  const handleRedoClick = () => {
    canvasRef.current?.redo();
  };

  const handleClearClick = () => {
    canvasRef.current?.clearCanvas();
  };

  const handleResetClick = () => {
    canvasRef.current?.resetCanvas();
  };

  const handleFlipClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="canvas-sketch-wrapper">
      <div className="template-section">
        <div className="carousel-container">
          <Slider {...sliderSettings}>
    {templates.map((tem, index) => (
      <div key={index} className="carousel-slide">
        <img
          src={tem}
          alt={`Template ${index + 1}`}
          className="carousel-image"
          onClick={() => handleTemplateClick(tem)}
        />
      </div>
    ))}
  </Slider>
        </div>
      </div>
      
      <div className="instructions-vintage">
        <div className="instruction-item">
          <span className="instruction-number">1</span>
          <span className="instruction-text">Choose a template from above</span>
        </div>
        <div className="instruction-item">
          <span className="instruction-number">2</span>
          <span className="instruction-text">Upload your photo or draw on the canvas</span>
        </div>
        <div className="instruction-item">
          <span className="instruction-number">3</span>
          <span className="instruction-text">Flip the card to write your message</span>
        </div>
        <div className="instruction-item">
          <span className="instruction-number">4</span>
          <span className="instruction-text">Preview and download your postcard</span>
        </div>
      </div>
      
      {! preview && (
      <div className="canvas-section">
      
      <div className="flip-container">
        <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
          <div className="flip-card-front">
            <div className="d-flex flex-column gap-2 p-2 canvas-container">
              <ReactSketchCanvas
              className="canvas"
                ref={canvasRef}
                strokeColor={strokeColor}
                backgroundImage={backgroundImage}
                width="700px"
                height="440px"
                canvasColor="transparent"
                preserveBackgroundImageAspectRatio="none"
              />
              <div className="d-flex gap-2 align-items-center ">
                <label htmlFor="backgroundImage" className="custom-file-upload">
                  <FiUpload />
                </label>
                <input
                  type="file"
                  accept="image/*"
                  id="backgroundImage"
                  onChange={handleBackgroundImageChange}
                />
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  disabled={!eraseMode}
                  onClick={handlePenClick}
                >
                  <FiEdit2 />
                </button>
                <input
                id="colorPicker"
                  type="color"
                  value={strokeColor}
                  onChange={handleStrokeColorChange}
                />
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  disabled={eraseMode}
                  onClick={handleEraserClick}
                >
                  <FaEraser />
                </button>
                <div className="vr" />
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleUndoClick}
                >
                  <FiRotateCcw />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleRedoClick}
                >
                  <FiRotateCw />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleClearClick}
                >
                  <FiTrash2 />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleResetClick}
                >
                  <FiRefreshCw />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleFlipClick}
                >
                  <FiRepeat />
                </button>
              </div>
            </div>
          </div>
          <div className="flip-card-back">
            <div className="postcard-container">
              <div className="postcard">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="postcard-textarea"
                  placeholder="Write something..."
                  style={{ fontFamily: font, color: fontColor }}
                />
              </div>
              
              <select
                value={font}
                onChange={(e) => setFont(e.target.value)}
                className="form-control"
              >
                {fonts.map((item) => (
                  <option
                    value={item.family}
                    key={item.family}
                    style={{ fontFamily: item.family }}
                  >
                    {item.family}
                  </option>
                ))}
              </select>
              
              <div className="flip-card-back-controls">
                <input
                  type="color"
                  value={fontColor}
                  onChange={(e) => setFontColor(e.target.value)}
                  className="form-control"
                />
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleFlipClick}
                >
                  <FiRepeat /> Flip
                </button>
                <button
                  onClick={() => handleShowPreview(true)}
                  className="open-preview-button"
                >
                  <FiEye /> Preview
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
        </div>
        )}
        
        {preview && imageURL && (
        <div className="preview-container">
          <div className="preview">
            <h1>Preview</h1>
            <button onClick={() => handleShowPreview(false)}><FiX /></button>
            <div className="preview-image">
              <img src={imageURL} alt="Final Sketch Preview" />
            </div>
            <div className="preview-buttons">
              <button className="cancel" onClick={() => handleShowPreview(false)}>
                <FiX /> Cancel
              </button>
              <a href={imageURL} download="postcard.png">
                <button className="download"><FiDownload /> Download</button>
              </a>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default CanvasSketch;
