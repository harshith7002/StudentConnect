import React, { useRef, useEffect, useState } from 'react';
import Peer from 'simple-peer';
import io from 'socket.io-client';
import './VideoChat.css';

function VideoChat({ sessionId, userType }) {
  const [stream, setStream] = useState(null);
  const [receivingCall, setReceivingCall] = useState(false);
  const [caller, setCaller] = useState('');
  const [callerSignal, setCallerSignal] = useState(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [callEnded, setCallEnded] = useState(false);

  const userVideo = useRef();
  const partnerVideo = useRef();
  const socket = useRef();

  useEffect(() => {
    socket.current = io('http://localhost:8080');

    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((currentStream) => {
        setStream(currentStream);
        if (userVideo.current) {
          userVideo.current.srcObject = currentStream;
        }
      })
      .catch((err) => console.error('Error accessing media devices:', err));

    socket.current.on('callUser', (data) => {
      setReceivingCall(true);
      setCaller(data.from);
      setCallerSignal(data.signal);
    });

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (socket.current) {
        socket.current.disconnect();
      }
    };
  }, []);

  const callUser = () => {
    const peer = new Peer({
      initiator: true,
      trickle: false,
      stream: stream
    });

    peer.on('signal', (data) => {
      socket.current.emit('callUser', {
        userToCall: sessionId,
        signalData: data,
        from: userType
      });
    });

    peer.on('stream', (remoteStream) => {
      if (partnerVideo.current) {
        partnerVideo.current.srcObject = remoteStream;
      }
    });

    socket.current.on('callAccepted', (signal) => {
      setCallAccepted(true);
      peer.signal(signal);
    });
  };

  const answerCall = () => {
    setCallAccepted(true);
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream: stream
    });

    peer.on('signal', (data) => {
      socket.current.emit('answerCall', { signal: data, to: caller });
    });

    peer.on('stream', (remoteStream) => {
      partnerVideo.current.srcObject = remoteStream;
    });

    peer.signal(callerSignal);
  };

  const endCall = () => {
    setCallEnded(true);
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    window.location.reload();
  };

  return (
    <div className="video-chat-container">
      <div className="video-grid">
        <div className="video-wrapper">
          <video playsInline muted ref={userVideo} autoPlay className="user-video" />
          <p className="video-label">You</p>
        </div>
        {callAccepted && !callEnded && (
          <div className="video-wrapper">
            <video playsInline ref={partnerVideo} autoPlay className="partner-video" />
            <p className="video-label">Partner</p>
          </div>
        )}
      </div>

      <div className="video-controls">
        {receivingCall && !callAccepted && (
          <button onClick={answerCall} className="answer-btn">
            Answer Call
          </button>
        )}
        {!callAccepted && !receivingCall && (
          <button onClick={callUser} className="call-btn">
            Start Call
          </button>
        )}
        {callAccepted && !callEnded && (
          <button onClick={endCall} className="end-btn">
            End Call
          </button>
        )}
      </div>
    </div>
  );
}

export default VideoChat;