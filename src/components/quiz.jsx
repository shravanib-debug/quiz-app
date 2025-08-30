import { useState } from "react";  // <-- make sure this is imported
import Results from "./results.jsx";
function Quiz() {
  const questionBank = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "London", "Paris", "Rome"],
      answer: "Paris",
    },
    {
      question: "Which language is used for web apps?",
      options: ["Php", "Python", "JS", "All"],
      answer: "All",
    },
    {
      question: "What does JSX stand for?",
      options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "None"],
      answer: "JavaScript XML",
    },
  ];
  const initialAnswers=[null,null,null];
const[userAnswers,setUserAnswers]=useState(initialAnswers);
const[currentQuestion,setCurrentQuestion]=useState(0)
const selectedAnswer= userAnswers[currentQuestion];
const[isQuizFinished,setIsQuizFinished]=useState(false)
  // ✅ use only state, no var needed
  

  function handleSelectOption(option) {
     // ✅ update state
     const newUserAnswers=[...userAnswers];
     newUserAnswers[currentQuestion]= option;
     setUserAnswers(newUserAnswers);
  }
  function goToNext(){
    if(currentQuestion=== questionBank.length-1){
      setIsQuizFinished(true);
    }
    else{setCurrentQuestion(currentQuestion+1);}

  }
function goToPrev(){
  if(currentQuestion>0){
setCurrentQuestion(currentQuestion-1)
}
}
function restartQuiz(){
   setUserAnswers(initialAnswers);  // ✅ correct
  setCurrentQuestion(0);
  setIsQuizFinished(false);
}
if(isQuizFinished){
  return <Results  userAnswers={userAnswers} questionBank={questionBank} restartQuiz={restartQuiz}/>
}
  return (
    <div>
      <h2>Question {currentQuestion+1}</h2>
      <p>{questionBank[currentQuestion].question}</p> {/* Example: showing first question */}

      {questionBank[currentQuestion].options.map((option) => (
        <button 
  className={"option " + (selectedAnswer == option ? "selected" : "")}  
  onClick={() => handleSelectOption(option)}
>
  {option}
</button>

      ))}

      {/* ✅ Now this updates automatically */}


      <div className="nav-buttons">
        <button onClick={goToPrev}disabled={currentQuestion==0}>Previous</button>
        <button onClick={goToNext}disabled={!selectedAnswer}>{currentQuestion=== questionBank.length-1 ?"Finish Quiz": "Next"}</button>
      </div>
    </div>
  );
}

export default Quiz;

