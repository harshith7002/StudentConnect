package com.studentconnect.repository;

import com.studentconnect.model.Doubt;
import com.studentconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DoubtRepository extends JpaRepository<Doubt, Long> {
    List<Doubt> findByStudent(User student);
    List<Doubt> findByTeacher(User teacher);
    List<Doubt> findByStatus(Doubt.Status status);
    List<Doubt> findByStudentAndIsSaved(User student, Boolean isSaved);
    List<Doubt> findByStatusOrderByCreatedAtDesc(Doubt.Status status);
}