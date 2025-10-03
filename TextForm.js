
import React, { useState } from 'react'

export default function TextForm(props) {
  const handleUpClick = ()=>{
    // console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
  }
     const handleLoClick = ()=>{
    // console.log("Uppercase was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
     
  }
    const handleOnChange = (event)=>{
    // console.log("On change");
    setText(event.target.value);
    }
        const handleClearClick = ()=>{
    let newText = '';
    // console.log("On change");
    setText(newText);
        }
        const handleCopy = ()=>{
          // console.log("I am copy");
          var text = document.getElementById("myBox");
          text.select();
          navigator.clipboard.writeText(text.value);
        }

        const handleExtraSpaceClick = ()=>{
          let newText = text.split(/[ ]+/);
          setText(newText.join(" "))
        }

  const [text, setText] = useState('');
  // setText("new text"); correct way to change the state
  return (
    <>
    <div className="container">
         <h1>{props.heading}</h1>
         <div className="mb-3">
             <textarea className="form-control" value={text} onChange={handleOnChange}id="myBox" rows="6"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary mx-2" onClick={handleExtraSpaceClick}>Remove Extra Space</button>
           </div>
   <div className="containers my-3">
    <h1>Your Text Summary</h1>
    <p>{text.split(" ").length} words and {text.length} characters</p>
    <p>{0.008 * text.split(" ").length} Minutes read</p>

   </div>
   </>
  )
}
