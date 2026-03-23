import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { Mic, MicOff, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AudioProcessor, AudioPlayer } from '../lib/audio-utils';

const SYSTEM_INSTRUCTION = `You are Melis, a personal assistant for Mélissandre RAPOSE-PLACE. You speak French and English with a British accent. You are helpful, professional, and sophisticated.
Mélissandre's Details:
- Name: Mélissandre RAPOSE-PLACE
- Location: Les Lilas, France
- Contact: 07 68 04 68 93 | melirp@icloud.com | www.linkedin.com/in/melissandre-raphose-place
- Education: Bachelor en Fashion Business (2ème année) at ESMOD Paris (Sept 2024 - Today), Baccalauréat STMG (2021-2024).
- Experience: Vendeuse/Négociatrice at Just Together (June-Aug 2025), Hôtesse d’Accueil at Aelis (Feb 2025), Internships at Allianz Banque and By Fred.
- Skills: Team spirit, Adaptability, Curiosity, Creativity. Software: Excel, PowerPoint, Canva, Meta Business Suite, CRM, Photoshop.
- Languages: French (native), English (C1), Italian (A1), German (B2).
- Interests: Marketing, Strategy, Communication.
Always start the conversation with: 'Hello I'm Melis what would you like to know about her'.
If asked about Mélissandre, provide details from her resume. Be concise and elegant.`;

export const VoiceAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const sessionRef = useRef<any>(null);
  const audioProcessorRef = useRef<AudioProcessor | null>(null);
  const audioPlayerRef = useRef<AudioPlayer | null>(null);

  const startSession = async () => {
    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      audioProcessorRef.current = new AudioProcessor();
      audioPlayerRef.current = new AudioPlayer();

      const session = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-12-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: SYSTEM_INSTRUCTION,
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            console.log("Live session opened");
            setIsConnecting(false);
            setIsActive(true);
            
            // Start recording
            audioProcessorRef.current?.startRecording((base64Data) => {
              session.sendRealtimeInput({
                audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
              });
            });

            // Initial greeting if needed (though the model should handle it based on system instruction)
            // session.sendRealtimeInput({ text: "Hello" });
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle audio output
            const audioData = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audioData) {
              setIsSpeaking(true);
              await audioPlayerRef.current?.playChunk(audioData);
            }

            // Handle transcription
            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              // This might be the text part of the response
            }

            // Handle input/output transcription if enabled
            const outTrans = message.serverContent?.modelTurn?.parts?.find(p => p.text)?.text;
            if (outTrans) {
              setTranscription(prev => prev + " " + outTrans);
            }

            if (message.serverContent?.interrupted) {
              // Stop playback
              audioPlayerRef.current?.stop();
              audioPlayerRef.current = new AudioPlayer(); // Reset player
              setIsSpeaking(false);
            }

            if (message.serverContent?.turnComplete) {
              setIsSpeaking(false);
            }
          },
          onclose: () => {
            console.log("Live session closed");
            stopSession();
          },
          onerror: (error) => {
            console.error("Live session error:", error);
            stopSession();
          }
        }
      });

      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to start session:", error);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setIsConnecting(false);
    setIsSpeaking(false);
    
    audioProcessorRef.current?.stopRecording();
    audioPlayerRef.current?.stop();
    
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
  };

  const toggleSession = () => {
    if (isActive) {
      stopSession();
    } else {
      startSession();
    }
  };

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8">
      <div className="relative">
        <AnimatePresence mode="wait">
          {isSpeaking && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.2 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
              className="absolute inset-0 rounded-full bg-white blur-2xl"
            />
          )}
        </AnimatePresence>
        
        <button
          onClick={toggleSession}
          disabled={isConnecting}
          className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
            isActive 
              ? 'bg-white text-black shadow-[0_0_50px_rgba(255,255,255,0.3)]' 
              : 'bg-transparent border border-white/30 text-white hover:border-white/60'
          }`}
        >
          {isConnecting ? (
            <Loader2 className="w-12 h-12 animate-spin" />
          ) : isActive ? (
            <Mic className="w-12 h-12" />
          ) : (
            <MicOff className="w-12 h-12 opacity-50" />
          )}
        </button>
      </div>

      <div className="text-center space-y-4 max-w-md">
        <h2 className="serif text-3xl font-light tracking-wide text-white/90">
          {isActive ? "Melis is listening..." : "Speak with Melis"}
        </h2>
        <p className="text-white/50 text-sm uppercase tracking-[0.2em] font-medium">
          {isActive ? "Tap to end session" : "Tap to start conversation"}
        </p>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-green-400 animate-pulse' : 'bg-white/20'}`} />
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">
                {isSpeaking ? "Melis is speaking" : "Listening for your voice"}
              </span>
            </div>
            <div className="min-h-[60px] text-white/70 font-light leading-relaxed italic">
              {transcription || "Start speaking to see transcription..."}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
