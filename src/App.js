import React, { useState } from "react";
import axios from "axios";

export default function InstagramDownloader() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [videoSrc, setVideoSrc] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter an Instagram URL");
      return;
    }
    setError("");
    setVideoSrc("");

    try {
      const options = {
        method: "GET",
        url: "https://instagram-downloader-download-instagram-reels-videos.p.rapidapi.com/post.php",
        params: { url },
        headers: {
          "x-rapidapi-key": "b40832e3f5msh13eb64b9d2f38aap1e2d2djsn39dd5e2ceec0",
          "x-rapidapi-host": "instagram-downloader-download-instagram-reels-videos.p.rapidapi.com",
        },
      };

      const response = await axios.request(options);
      console.log("API Response:", response.data);

      const data = response.data?.data?.[0];
      if (data?.download) {
        setVideoSrc(data.download);
      } else {
        setError("No video found. Try another Instagram URL.");
      }
    } catch (err) {
      console.error(err);
      setError("Error fetching video. Please try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #fbc2eb, #a6c1ee)",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#fff" }}>
        Instagram Video Downloader
      </h1>

      {/* Input + Button */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Enter Instagram URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            width: "300px",
          }}
        />
        <button
          onClick={handleDownload}
          style={{
            padding: "10px 20px",
            background: "#e1306c",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Fetch
        </button>
      </div>

      {error && <p style={{ color: "red", marginBottom: "20px" }}>{error}</p>}

      {videoSrc && (
        <div>
          <video
            src={videoSrc}
            controls
            autoPlay
            style={{
              width: "500px",
              maxWidth: "100%",
              borderRadius: "10px",
              marginTop: "20px",
            }}
          />
          <br />
          <a
            href={videoSrc}
            download
            style={{
              display: "inline-block",
              marginTop: "15px",
              padding: "10px 20px",
              background: "green",
              color: "#fff",
              borderRadius: "5px",
              textDecoration: "none",
            }}
          >
            Download Video
          </a>
        </div>
      )}
    </div>
  );
}
