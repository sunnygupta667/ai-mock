import { SaveModal } from "./save-modal";
import { TooltipButton } from "./tooltip-button";
import { db } from "@/config/firebase.config";
import { useWebSpeech } from "@/hooks/useWebSpeech";
import { chatSession } from "@/scripts";
import { useAuth } from "@clerk/clerk-react";
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import {
  CircleStop,
  Loader,
  Mic,
  RefreshCw,
  Save,
  Video,
  VideoOff,
  WebcamIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import WebCam from "react-webcam";
import { toast } from "sonner";

interface RecordAnswerProps {
  question: { question: string; answer: string };
  isWebCam: boolean;
  setIsWebCam: (value: boolean) => void;
}

interface AIResponse {
  ratings: number;
  feedback: string;
}

export const RecordAnswer = ({
  question,
  isWebCam,
  setIsWebCam,
}: RecordAnswerProps) => {
  const { isRecording, transcript, start, stop, reset } = useWebSpeech();
  const [userAnswer, setUserAnswer] = useState("");
  const [aiResult, setAiResult] = useState<AIResponse | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const { userId } = useAuth();
  const { interviewId } = useParams();

  useEffect(() => {
    setUserAnswer(transcript);
  }, [transcript]);

  const recordUserAnswer = async () => {
    if (isRecording) {
      stop();

      if (userAnswer.length < 30) {
        toast.error("Answer too short", {
          description: "Please provide at least 30 characters",
        });
        return;
      }

      const prompt = `
        Question: "${question.question}"
        Correct Answer: "${question.answer}"
        User Answer: "${userAnswer}"
        Rate the answer from 1 to 10 and give constructive feedback.
        Respond ONLY with JSON in this exact format:
        {
          "ratings": number,
          "feedback": string
        }
      `;

      try {
        setIsAiGenerating(true);

        const response = await chatSession.sendMessage(prompt);
        const rawText = await response.response.text();

        // Extract only JSON from the AI response
        const cleanText = rawText.match(/{[\s\S]*}/)?.[0];
        if (!cleanText) throw new Error("No valid JSON found in AI response");

        const result: AIResponse = JSON.parse(cleanText);
        setAiResult(result);
      } catch (err) {
        toast.error("AI Error", {
          description: "Could not generate AI feedback",
        });
        console.error("AI feedback error:", err);
        setAiResult({ ratings: 0, feedback: "AI failed" });
      } finally {
        setIsAiGenerating(false);
      }
    } else {
      reset();
      start();
    }
  };

  const recordNewAnswer = () => {
    reset();
    start();
    setUserAnswer("");
  };

  const saveUserAnswer = async () => {
    if (!aiResult || !userId) return;
    setLoading(true);

    const q = query(
      collection(db, "userAnswers"),
      where("userId", "==", userId),
      where("question", "==", question.question)
    );

    try {
      const docs = await getDocs(q);
      if (!docs.empty) {
        toast.info("Already saved", {
          description: "You have already answered this question.",
        });
        return;
      }

      await addDoc(collection(db, "userAnswers"), {
        mockIdRef: interviewId,
        question: question.question,
        correct_ans: question.answer,
        user_ans: userAnswer,
        feedback: aiResult.feedback,
        rating: aiResult.ratings,
        userId,
        createdAt: serverTimestamp(),
      });

      toast.success("Saved", {
        description: "Answer successfully saved!",
      });
    } catch (err) {
      toast.error("Save Failed", {
        description: "Could not save the answer.",
      });
      console.error(err);
    } finally {
      setLoading(false);
      setOpen(false);
      reset();
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 mt-4">
      <SaveModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={saveUserAnswer}
        loading={loading}
      />

      <div className="w-full h-[400px] md:w-96 flex flex-col items-center justify-center border p-4 bg-gray-50 rounded-md">
        {isWebCam ? (
          <WebCam
            onUserMedia={() => setIsWebCam(true)}
            onUserMediaError={() => setIsWebCam(false)}
            className="w-full h-full object-cover rounded-md"
          />
        ) : (
          <WebcamIcon className="min-w-24 min-h-24 text-muted-foreground" />
        )}
      </div>

      <div className="flex justify-center gap-3">
        <TooltipButton
          content={isWebCam ? "Turn Off" : "Turn On"}
          icon={isWebCam ? <VideoOff /> : <Video />}
          onClick={() => setIsWebCam(!isWebCam)}
        />
        <TooltipButton
          content={isRecording ? "Stop Recording" : "Start Recording"}
          icon={isRecording ? <CircleStop /> : <Mic />}
          onClick={recordUserAnswer}
        />
        <TooltipButton
          content="Record Again"
          icon={<RefreshCw />}
          onClick={recordNewAnswer}
        />
        <TooltipButton
          content="Save Result"
          icon={isAiGenerating ? <Loader className="animate-spin" /> : <Save />}
          onClick={() => setOpen(true)}
          disbaled={!aiResult}
        />
      </div>

      <div className="w-full mt-4 p-4 border rounded-md bg-gray-50">
        <h2 className="text-lg font-semibold">Your Answer:</h2>
        <p className="text-sm mt-2 text-gray-700 whitespace-pre-wrap">
          {userAnswer || "Start speaking to see the transcript..."}
        </p>
        {isRecording && (
          <p className="text-sm text-gray-500 mt-2">
            <strong>Recording...</strong>
          </p>
        )}
        {aiResult && (
          <div className="mt-4">
            <p className="text-sm">
              <strong>Rating:</strong> {aiResult.ratings}/10
            </p>
            <p className="text-sm mt-2">
              <strong>Feedback:</strong> {aiResult.feedback}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
