import { useEffect, useRef, useState } from "react";

const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export const useWebSpeech = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!SpeechRecognition) {
      console.error("SpeechRecognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    let finalTranscript = "";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript + " ";
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      setTranscript(finalTranscript + interimTranscript);
    };

    recognition.onerror = (e: any) => {
      console.error("SpeechRecognition error", e);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false); // Optional: if you want to automatically detect stop
    };

    recognitionRef.current = recognition;
  }, []);

  const start = () => {
    if (recognitionRef.current && !isRecording) {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        console.error("Failed to start recognition:", e);
      }
    }
  };

  const stop = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const reset = () => {
    setTranscript("");
  };

  return { isRecording, transcript, start, stop, reset };
};







// import { useEffect, useRef, useState } from "react";


// const SpeechRecognition =
//   (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

// export const useWebSpeech = () => {
//   const [isRecording, setIsRecording] = useState(false);
//   const [transcript, setTranscript] = useState("");
//   const recognitionRef = useRef<any>(null);
//   const finalTranscriptRef = useRef("");

//   useEffect(() => {
//     if (!SpeechRecognition) {
//       console.error("❌ SpeechRecognition not supported in this browser.");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.interimResults = true;
//     recognition.continuous = true;

//     recognition.onresult = (event: SpeechRecognitionEvent) => {
//       let interimTranscript = "";

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         const result = event.results[i];
//         if (result.isFinal) {
//           finalTranscriptRef.current += result[0].transcript + " ";
//         } else {
//           interimTranscript += result[0].transcript;
//         }
//       }

//       setTranscript(finalTranscriptRef.current + interimTranscript);
//     };

//     recognition.onerror = (e: any) => {
//       console.error("❌ SpeechRecognition error:", e.error);

//       // Auto-restart if it’s a network or no-speech error
//       if (e.error === "network" || e.error === "no-speech") {
//         recognition.stop();
//         setTimeout(() => recognition.start(), 1000);
//       }

//       setIsRecording(false);
//     };

//     recognition.onend = () => {
//       setIsRecording(false);
//     };

//     recognitionRef.current = recognition;
//   }, []);

//   const start = () => {
//     if (recognitionRef.current && !isRecording) {
//       try {
//         recognitionRef.current.start();
//         setIsRecording(true);
//       } catch (e) {
//         console.error("❌ Failed to start recognition:", e);
//       }
//     }
//   };

//   const stop = () => {
//     if (recognitionRef.current && isRecording) {
//       recognitionRef.current.stop();
//       setIsRecording(false);
//     }
//   };

//   const reset = () => {
//     finalTranscriptRef.current = "";
//     setTranscript("");
//   };

//   return { isRecording, transcript, start, stop, reset };
// };