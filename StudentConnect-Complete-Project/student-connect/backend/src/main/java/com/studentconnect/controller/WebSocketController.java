package com.studentconnect.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class WebSocketController {

    @MessageMapping("/callUser")
    @SendTo("/topic/call")
    public Map<String, Object> handleCall(Map<String, Object> message, SimpMessageHeaderAccessor headerAccessor) {
        return message;
    }

    @MessageMapping("/answerCall")
    @SendTo("/topic/answer")
    public Map<String, Object> handleAnswer(Map<String, Object> message, SimpMessageHeaderAccessor headerAccessor) {
        return message;
    }

    @MessageMapping("/doubt-update")
    @SendTo("/topic/doubts")
    public Map<String, Object> handleDoubtUpdate(Map<String, Object> message) {
        return message;
    }
}