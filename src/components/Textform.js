import React, { useState } from 'react';

export default function TextForm(props) {

  const [text, setText] = useState("");

  // Upper Case
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  // Lower Case
  const handlelowClick = () => {
    setText(text.toLowerCase());
  };

  // Remove duplicates
  const handleDuplicate = () => {
    let words = text.trim().split(/\s+/);
    let uniqueWords = [...new Set(words)];
    setText(uniqueWords.join(" "));
  };

  const handleOnchange = (event) => {
    setText(event.target.value);
  };

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className='container'>

      <h1>{props.Heading}</h1>

      <div className="mb-3">

        <label htmlFor="myBox" className="form-label">
          Enter Text
        </label>

        <textarea
          className="form-control"
          id="myBox"
          rows="3"
          value={text}
          onChange={handleOnchange}
        ></textarea>

        {/* Upper Case Button */}
        <button
          className="btn btn-primary mx-2"
          onClick={handleUpClick}
          disabled={text.length === 0}
        >
          Convert to Upper Case
        </button>

        {/* Lower Case Button */}
        <button
          className="btn btn-primary mx-2"
          onClick={handlelowClick}
          disabled={text.length === 0}
        >
          Convert to Lower Case
        </button>

        {/* Remove Duplicates Button */}
        <button
          className="btn btn-primary mx-2"
          onClick={handleDuplicate}
          disabled={text.length === 0}
        >
          Remove Duplicates
        </button>

      </div>

      <div className='container'>

        <h2>Your Text Summary</h2>

        <p>
          {wordCount} words and {text.length} characters
        </p>

        <p>
          {0.008 * wordCount} minutes read
        </p>

        <h2>Preview</h2>

        <p>
          {text.length > 0 ? text : "Enter something to preview it here"}
        </p>

      </div>

    </div>
  );
}