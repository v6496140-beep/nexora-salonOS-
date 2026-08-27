/**
 * Synthesizes a premium, high-frequency chime sound using the Web Audio API.
 * This approach avoids external asset dependencies and ensures instant playback.
 */
export const playPremiumChime = () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return;

  const audioCtx = new AudioContextClass();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  // A high-pitched sine wave for a clean, "tech" chime feel
  oscillator.type = "sine";
  
  // Start at a high frequency (A5) and slide slightly for character
  oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); 
  oscillator.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.1);
  oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.4);

  // Envelope: Quick attack, long smooth decay
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.02); // Soft attack
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6); // Gentle fade out

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.6);
};
