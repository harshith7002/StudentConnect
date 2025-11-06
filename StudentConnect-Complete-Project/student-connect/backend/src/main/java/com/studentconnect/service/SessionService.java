package com.studentconnect.service;

import com.studentconnect.model.Session;
import com.studentconnect.model.User;
import com.studentconnect.repository.SessionRepository;
import com.studentconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SessionService {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public List<Session> getTeacherSessions(Long teacherId) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        return sessionRepository.findByTeacher(teacher);
    }

    public List<Session> getStudentSessions(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return sessionRepository.findByStudent(student);
    }

    @Transactional
    public Session createSession(Long studentId, Long teacherId, String subject) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        Session session = new Session();
        session.setStudent(student);
        session.setTeacher(teacher);
        session.setSubject(subject);
        session.setStatus(Session.Status.SCHEDULED);

        return sessionRepository.save(session);
    }

    @Transactional
    public Session updateSessionStatus(Long sessionId, Session.Status status) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        session.setStatus(status);

        if (status == Session.Status.IN_PROGRESS) {
            session.setStartedAt(LocalDateTime.now());
        } else if (status == Session.Status.COMPLETED || status == Session.Status.CANCELLED) {
            session.setEndedAt(LocalDateTime.now());
        }

        return sessionRepository.save(session);
    }
}