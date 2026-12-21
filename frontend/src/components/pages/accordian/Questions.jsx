import React from 'react';
import { questions } from './Api';
import Answers from './Answers';
import './Accordians.css';

// the questions never change, so they are read directly instead of being copied into state
const Questions = () => {
    return (
        <div id="Questions">
            <h2> Questions Related to Harvest Tech </h2>
            {questions.map((curElem) => (
                <Answers key={curElem.id} {...curElem} />
            ))}
        </div>
    )
}

export default Questions;
