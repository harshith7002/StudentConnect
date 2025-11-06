package com.studentconnect.controller;

import com.studentconnect.dto.AnswerRequest;
import com.studentconnect.dto.DoubtRequest;
import com.studentconnect.model.Doubt;
import com.studentconnect.service.DoubtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doubts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class DoubtController {

    private final DoubtService doubtService;

    @GetMapping
    public ResponseEntity<List<Doubt>> getAllDoubts() {
        return ResponseEntity.ok(doubtService.getAllDoubts());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Doubt>> getStudentDoubts(@PathVariable Long studentId) {
        return ResponseEntity.ok(doubtService.getStudentDoubts(studentId));
    }

    @GetMapping("/unanswered")
    public ResponseEntity<List<Doubt>> getUnansweredDoubts() {
        return ResponseEntity.ok(doubtService.getUnansweredDoubts());
    }

    @GetMapping("/saved/{studentId}")
    public ResponseEntity<List<Doubt>> getSavedDoubts(@PathVariable Long studentId) {
        return ResponseEntity.ok(doubtService.getSavedDoubts(studentId));
    }

    @PostMapping
    public ResponseEntity<Doubt> postDoubt(
            @RequestBody DoubtRequest request,
            @RequestParam Long studentId
    ) {
        return ResponseEntity.ok(doubtService.postDoubt(request, studentId));
    }

    @PutMapping("/{doubtId}/answer")
    public ResponseEntity<Doubt> answerDoubt(
            @PathVariable Long doubtId,
            @RequestBody AnswerRequest request,
            @RequestParam Long teacherId
    ) {
        return ResponseEntity.ok(doubtService.answerDoubt(doubtId, request, teacherId));
    }

    @PutMapping("/{doubtId}/save")
    public ResponseEntity<Doubt> toggleSaveDoubt(@PathVariable Long doubtId) {
        return ResponseEntity.ok(doubtService.toggleSaveDoubt(doubtId));
    }

    @DeleteMapping("/{doubtId}")
    public ResponseEntity<Void> deleteDoubt(@PathVariable Long doubtId) {
        doubtService.deleteDoubt(doubtId);
        return ResponseEntity.ok().build();
    }
}