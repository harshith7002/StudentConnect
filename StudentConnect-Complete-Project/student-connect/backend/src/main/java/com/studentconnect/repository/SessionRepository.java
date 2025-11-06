package com.studentconnect.repository;

import com.studentconnect.model.Session;
import com.studentconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    List<Session> findByStudent(User student);
    List<Session> findByTeacher(User teacher);
    List<Session> findByStatus(Session.Status status);
    List<Session> findByTeacherAndStatus(User teacher, Session.Status status);
}