/**
 * Hybrid Speaking Practice Engine ($0 cost, zero backend):
 * 1. Live browser Web Speech API SpeechRecognition (he-IL / uz-UZ) where supported.
 * 2. Universal MediaRecorder "Record & Compare" (works on iOS Safari, Android Chrome, Desktop)
 *    with automatic Blob URL cleanup.
 */

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isRecorderSupported() {
  return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

/**
 * Starts a single speech recognition attempt in 'he' (he-IL) or 'uz' (uz-UZ).
 * Returns a controller { stop } and calls callbacks.
 */
export function startSpeechRecognition(lang, { onResult, onError, onEnd }) {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    if (onError) onError('unsupported');
    return { stop() {} };
  }

  const recognition = new Rec();
  recognition.lang = lang === 'he' ? 'he-IL' : 'uz-UZ';
  recognition.interimResults = false;
  recognition.maxAlternatives = 4;

  recognition.onresult = (event) => {
    const alts = [];
    if (event.results && event.results[0]) {
      for (let i = 0; i < event.results[0].length; i++) {
        alts.push(event.results[0][i].transcript);
      }
    }
    if (onResult) onResult(alts);
  };

  recognition.onerror = (event) => {
    if (onError) onError(event.error || 'error');
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  try {
    recognition.start();
  } catch {
    if (onError) onError('start-failed');
  }

  return {
    stop() {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    }
  };
}

/**
 * Local voice recorder for "Record & Compare" shadowing exercises.
 */
export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.stream = null;
    this.chunks = [];
    this.blobUrl = null;
  }

  async start() {
    this.disposeUrl();
    this.chunks = [];
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaRecorder = new MediaRecorder(this.stream);
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start();
  }

  stop() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        this.stopStream();
        resolve(this.blobUrl);
        return;
      }
      this.mediaRecorder.onstop = () => {
        const mime = this.mediaRecorder.mimeType || 'audio/webm';
        const blob = new Blob(this.chunks, { type: mime });
        this.disposeUrl();
        this.blobUrl = URL.createObjectURL(blob);
        this.stopStream();
        resolve(this.blobUrl);
      };
      this.mediaRecorder.stop();
    });
  }

  playRecording() {
    return new Promise((resolve) => {
      if (!this.blobUrl) {
        resolve();
        return;
      }
      const audio = new Audio(this.blobUrl);
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }

  stopStream() {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }

  disposeUrl() {
    if (this.blobUrl) {
      URL.revokeObjectURL(this.blobUrl);
      this.blobUrl = null;
    }
  }

  destroy() {
    try {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
      }
    } catch {
      // ignore
    }
    this.stopStream();
    this.disposeUrl();
  }
}
