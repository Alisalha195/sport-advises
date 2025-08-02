import React, { useState } from "react";
import './CommonQuestions.css'
import SectionTitle from "../sectionTitle/SectionTitle";
import { questionsList } from "../Assets/assets";
const CommonQuestions = ({ goal }) => {

    const [activeQuestions, setActiveQuestions] = useState({})
    const activeQuestionToggle = (index) => {
        !activeQuestions[index] ? setActiveQuestions(prev => ({ ...prev, [index]: 1 })) : setActiveQuestions(prev => ({ ...prev, [index]: 0 }))
    }
    const questions=questionsList[goal].slice(0,3)
    return (
        <div className="common-questions section">
            <div className="section-container">
            <div className="section-content">
                <SectionTitle h1={'common questions'} />
                <div className="questions-wrapper">
                    {
                        questions.map((question, index) => (
                            <div className="single-question">
                                <div className="question">
                                    <div className="question-text">
                                        <b style={{ textTransform: 'capitalize' }}>question {index + 1}:</b> {question.question}
                                    </div>
                                    <button type="" onClick={() => activeQuestionToggle(index)}>{activeQuestions[index] ? '-' : '+'}</button>
                                </div>
                                <div className={activeQuestions[index] ? 'answer active' : 'answer'}>
                                    <div className="answer-text">
                                        <p><b style={{ textTransform: 'capitalize' }}>answer :</b> {question.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }

                </div>
            </div>
            </div>

        </div>
    )
}
export default CommonQuestions