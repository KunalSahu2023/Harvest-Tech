import React, { useState } from 'react';
import './Accordians.css';
import { FaMinus, FaPlus } from 'react-icons/fa';

const Answers = ({ id, question, answer }) => {
    const [show, setShow] = useState(false);
    return (
        <div className='main-div'>
            {/* one click handler only: a second onClick inside the button made the click toggle twice */}
            <button
                className='questions-btn'
                aria-expanded={show}
                aria-controls={`answer-${id}`}
                onClick={() => setShow(prev => !prev)}>
                <span>{question}</span>
                {show ? <FaMinus /> : <FaPlus />}
            </button>
            <div className="answer" id={`answer-${id}`}>
                {show && <p>{answer}</p>}
            </div>
        </div>
    )
}

export default Answers;
