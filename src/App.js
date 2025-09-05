import React, { useState } from "react";
import axios from "axios";

export default function TwitterDownloader() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [videoSrc, setVideoSrc] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter a Twitter/X URL");
      return;
    }
    setError("");
    setVideoSrc("");

    try {
      const options = {
        method: "GET",
        url: "https://twitter-downloader-download-twitter-videos-gifs-and-images.p.rapidapi.com/tweetgrab",
        params: { url },
        headers: {
          "x-rapidapi-key": "b40832e3f5msh13eb64b9d2f38aap1e2d2djsn39dd5e2ceec0",
          "x-rapidapi-host":
            "twitter-downloader-download-twitter-videos-gifs-and-images.p.rapidapi.com",
        },
      };

      const response = await axios.request(options);
      console.log("API Response:", response.data);

      // ✅ Extract video variants
      const variants = response.data?.media?.video?.variants || [];

      // ✅ Pick the first MP4 link (ignoring HLS)
      const mp4 = variants.find((v) => v.type === "video/mp4");

      if (mp4) {
        setVideoSrc(mp4.src);
      } else {
        setError("No downloadable video found. Try another URL.");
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
        Twitter/X Video Downloader
      </h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Enter Twitter/X URL"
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
            background: "#007bff",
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
