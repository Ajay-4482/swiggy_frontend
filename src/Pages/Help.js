import { useState } from "react";

const Help=()=>{
    const helpQuestions = [
  {
    question: "I want to partner my restaurant with Food",
    answer:
      "You can fill out our partnership form. Once submitted, our team will contact you within 3–5 business days.",
  },
  {
    question:
      "What are the mandatory documents needed to list my restaurant on Swiggy?",
    answer:
      "You need to provide your FSSAI license, GSTIN, PAN card, bank details, and address proof.",
  },
  {
    question: "I want to opt-out from Google reserve",
    answer:
      "Please email our support team with your restaurant details to initiate the opt-out process.",
  },
  {
    question:
      "After I submit all documents, how long will it take for my restaurant to go live on Swiggy?",
    answer:
      "Usually 7 working days after verification of all documents and menu listing.",
  },
  {
    question:
      "What is this one time Onboarding fees? Do I have to pay for it while registering?",
    answer:
      "Yes, a small one-time onboarding fee is charged during registration to cover verification and listing costs.",
  },
];

    const [openIndex, setopenIndex] = useState(null);

    const toggleAnswer = (index) => {
        setopenIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    return (
        <div className="help">
            <h1>Help & Support</h1>
            <p>Let's take a step ahead and help you better.</p>

            <div className="help__question-container">
                <div className="help__question-inner-container">
                    <h1>Partner Onboarding</h1>

                    {helpQuestions.map((item,index) => (
                        <div className="help__question" key={index}>
                            <div className="help__answer-info" onClick={() => toggleAnswer(index)}>
                                <span className="help__answer">{item.question}</span>
                                <img
                                    src={openIndex === index ? "/images/up-arrow.png" : "/images/down-arrow.png"}
                                    alt="Toggle"
                                    className="arrow-icon"
                                />
                            </div>
                            {openIndex === index && <p>{item.answer}</p>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Help;