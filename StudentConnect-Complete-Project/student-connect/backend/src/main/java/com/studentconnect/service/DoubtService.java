package com.studentconnect.service;

import com.studentconnect.dto.AnswerRequest;
import com.studentconnect.dto.DoubtRequest;
import com.studentconnect.model.Doubt;
import com.studentconnect.model.User;
import com.studentconnect.repository.DoubtRepository;
import com.studentconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DoubtService {

    private final DoubtRepository doubtRepository;
    private final UserRepository userRepository;

    public List<Doubt> getAllDoubts() {
        return doubtRepository.findAll();
    }

    public List<Doubt> getStudentDoubts(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return doubtRepository.findByStudent(student);
    }

    public List<Doubt> getUnansweredDoubts() {
        return doubtRepository.findByStatusOrderByCreatedAtDesc(Doubt.Status.PENDING);
    }

    public List<Doubt> getSavedDoubts(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return doubtRepository.findByStudentAndIsSaved(student, true);
    }

    @Transactional
    public Doubt postDoubt(DoubtRequest request, Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Doubt doubt = new Doubt();
        doubt.setQuestion(request.getQuestion());
        doubt.setStudent(student);
        doubt.setStatus(Doubt.Status.PENDING);

        return doubtRepository.save(doubt);
    }

    @Transactional
    public Doubt answerDoubt(Long doubtId, AnswerRequest request, Long teacherId) {
        Doubt doubt = doubtRepository.findById(doubtId)
                .orElseThrow(() -> new RuntimeException("Doubt not found"));

        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        doubt.setAnswer(request.getAnswer());
        doubt.setTeacher(teacher);
        doubt.setStatus(Doubt.Status.ANSWERED);
        doubt.setAnsweredAt(LocalDateTime.now());

        return doubtRepository.save(doubt);
    }

    @Transactional
    public Doubt toggleSaveDoubt(Long doubtId) {
        Doubt doubt = doubtRepository.findById(doubtId)
                .orElseThrow(() -> new RuntimeException("Doubt not found"));

        doubt.setIsSaved(!doubt.getIsSaved());
        return doubtRepository.save(doubt);
    }

    @Transactional
    public void deleteDoubt(Long doubtId) {
        doubtRepository.deleteById(doubtId);
    }
}