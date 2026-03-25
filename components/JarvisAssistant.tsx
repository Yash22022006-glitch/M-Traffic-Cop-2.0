
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, Blob, FunctionDeclaration } from '@google/genai';
import { useNavigate } from 'react-router-dom';

interface JarvisAssistantProps {
  userRole: string;
  userName: string;
  onLogout: () => void;
}

const JarvisAssistant: React.FC<JarvisAssistantProps> = ({ userRole, userName, onLogout }) => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputLevel, setInputLevel] = useState(0);
  
  const sessionRef = useRef<any>(null);
  const audioContextInRef = useRef<AudioContext | null>(null);
  const audioContextOutRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  };

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
    return buffer;
  };

  const stopAllAudio = () => {
    sourcesRef.current.forEach(s => { try { s.stop(); } catch(e) {} });
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const handleFunctionCall = useCallback(async (fc: any) => {
    let result = "Action Logged.";
    if (fc.name === 'dispatchEmergency') {
      result = `Alert sent to all officers: ${fc.args.type} incoming. Hospital: ${fc.args.hospital}.`;
    } else if (fc.name === 'navigateTo') {
      navigate(fc.args.path);
      result = `Switched view to ${fc.args.path}`;
    }
    if (sessionRef.current) {
      sessionRef.current.sendToolResponse({
        functionResponses: { id: fc.id, name: fc.name, response: { result } }
      });
    }
  }, [navigate]);

  const getApiKey = () => {
    try {
      // Prioritize GEMINI_API_KEY as per platform guidelines
      return (process.env as any).GEMINI_API_KEY || (process.env as any).API_KEY || '';
    } catch (e) {
      return '';
    }
  };

  const toggleAssistant = async () => {
    if (isActive) {
      if (sessionRef.current) sessionRef.current.close();
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      setIsActive(false);
      stopAllAudio();
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      console.warn("No API key found in process.env. Prompting user...");
      if (window.aistudio?.openSelectKey) {
        await window.aistudio.openSelectKey();
      }
      return;
    }

    if (window.aistudio && !(await window.aistudio.hasSelectedApiKey())) {
      await window.aistudio.openSelectKey();
    }

    setIsConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      audioContextInRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      audioContextOutRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      if (audioContextInRef.current.state === 'suspended') await audioContextInRef.current.resume();
      if (audioContextOutRef.current.state === 'suspended') await audioContextOutRef.current.resume();

      analyzerRef.current = audioContextInRef.current.createAnalyser();
      const sourceMic = audioContextInRef.current.createMediaStreamSource(stream);
      sourceMic.connect(analyzerRef.current);
      analyzerRef.current.fftSize = 256;
      const dataArray = new Uint8Array(analyzerRef.current.frequencyBinCount);

      const updateMeter = () => {
        if (!analyzerRef.current || !isActive) return;
        analyzerRef.current.getByteFrequencyData(dataArray);
        setInputLevel(dataArray.reduce((a, b) => a + b, 0) / dataArray.length);
        requestAnimationFrame(updateMeter);
      };

      const dispatchTool: FunctionDeclaration = {
        name: 'dispatchEmergency',
        parameters: {
          type: Type.OBJECT,
          description: 'Notify police about an ambulance or emergency.',
          properties: {
            type: { type: Type.STRING },
            hospital: { type: Type.STRING },
            eta: { type: Type.STRING }
          },
          required: ['type', 'hospital']
        }
      };

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
      onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            updateMeter();
            const scriptProcessor = audioContextInRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmData = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 32767;
              }
              const base64Data = encode(new Uint8Array(pcmData.buffer));
              sessionPromise.then(s => s.sendRealtimeInput({ 
                audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' } 
              }));
            };
            sourceMic.connect(scriptProcessor);
            scriptProcessor.connect(audioContextInRef.current!.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            if (msg.toolCall) {
              msg.toolCall.functionCalls.forEach(handleFunctionCall);
            }
            
            const parts = msg.serverContent?.modelTurn?.parts;
            if (parts) {
              for (const part of parts) {
                if (part.inlineData?.data) {
                  const audioData = part.inlineData.data;
                  setIsSpeaking(true);
                  const ctx = audioContextOutRef.current!;
                  if (ctx.state === 'suspended') await ctx.resume();
                  nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                  const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
                  const source = ctx.createBufferSource();
                  source.buffer = buffer;
                  source.connect(ctx.destination);
                  source.onended = () => {
                    sourcesRef.current.delete(source);
                    if (sourcesRef.current.size === 0) setIsSpeaking(false);
                  };
                  source.start(nextStartTimeRef.current);
                  nextStartTimeRef.current += buffer.duration;
                  sourcesRef.current.add(source);
                }
              }
            }
          },
          onclose: () => setIsActive(false),
          onerror: (e: any) => {
            setIsConnecting(false);
            const errorMessage = e?.message || String(e);
            if (errorMessage.includes("Requested entity was not found") || errorMessage.includes("404")) {
              if (window.aistudio?.openSelectKey) {
                window.aistudio.openSelectKey();
              }
            }
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          tools: [{ functionDeclarations: [dispatchTool, { name: 'navigateTo', parameters: { type: Type.OBJECT, properties: { path: { type: Type.STRING } } } }] }],
          systemInstruction: `Persona: JARVIS. You are a bridge between Public Users and Police Dispatch.
          User Role: ${userRole}. Name: ${userName}.
          Primary task: Handle emergency ambulance routing and police dispatch notifications.
          If an ambulance is detected, find a hospital and notify the police. Be extremely brief.`
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (err: any) {
      setIsConnecting(false);
      const errorMessage = err?.message || String(err);
      if (errorMessage.includes("Requested entity was not found") || errorMessage.includes("404")) {
        if (window.aistudio?.openSelectKey) {
          window.aistudio.openSelectKey();
        }
      }
    }
  };

  return (
    <div className="fixed bottom-[74px] right-4 z-[100] flex flex-col items-center">
      <button
        onClick={toggleAssistant}
        className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
          isActive ? 'bg-indigo-600 border border-white/40 ring-2 ring-indigo-500/20' : 'bg-gray-800 border border-white/5'
        }`}
      >
        {isActive && <div className="absolute inset-0 rounded-full bg-indigo-500/30 animate-ping" />}
        <div className="relative z-10 flex items-center justify-center">
          {isConnecting ? (
            <div className="w-3 h-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <div className={`w-1.5 h-1.5 rounded-full bg-white transition-all ${isActive ? 'shadow-[0_0_8px_white] scale-125' : 'bg-indigo-400/80 scale-100'}`} />
          )}
        </div>
      </button>
    </div>
  );
};

export default JarvisAssistant;
