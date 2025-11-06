package com.studentconnect.controller;

import com.studentconnect.model.Session;
import com.studentconnect.service.SessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class SessionController {

    private final SessionService sessionService;

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Session>> getTeacherSessions(@PathVariable Long teacherId) {
        return ResponseEntity.ok(sessionService.getTeacherSessions(teacherId));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Session>> getStudentSessions(@PathVariable Long studentId) {
        return ResponseEntity.ok(sessionService.getStudentSessions(studentId));
    }

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        Long teacherId = Long.valueOf(request.get("teacherId").toString());
        String subject = request.get("subject").toString();

        return ResponseEntity.ok(sessionService.createSession(studentId, teacherId, subject));
    }

    @PutMapping("/{sessionId}/status")
    public ResponseEntity<Session> updateSessionStatus(
            @PathVariable Long sessionId,
            @RequestBody Map<String, String> request
    ) {
        Session.Status status = Session.Status.valueOf(request.get("status"));
        return ResponseEntity.ok(sessionService.updateSessionStatus(sessionId, status));
    }
}