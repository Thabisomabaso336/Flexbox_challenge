import React from 'react'
export default function Flexbox() {
  return (
    <div className="main" style={{ border: "1px solid blue" }}>
      <div
        className="flexbox"
        style={{
          backgroundColor: "yellow",
          width: "170px",
          height: "40vh",
          display: "inline-block",
        }}
      ></div>
      <div
        className="rectangle"
        style={{
          backgroundColor: "skyblue",
          width: "45vh",
          height: "18vh",
          borderRadius: "0px",
          borderColor: "blue",
          display: "inline-block",
        }}
      ></div>
      <span
        className="dot"
        style={{
          backgroundColor: "red",
          width: "170px",
          height: "170px",
          display: "inline-block",
          borderRadius: "50%",
          alignSelf: "center",
        }}
      ></span>
      <span
        className="dot"
        style={{
          backgroundColor: "skyblue",
          width: "170px",
          height: "170px",
          display: "inline-block",
          borderRadius: "50%",
        }}
      ></span>
    </div>
  );
}
