package com.taskflow.task;

import com.taskflow.common.ApiException;
import com.taskflow.common.ApiMessage;
import com.taskflow.user.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TaskService {
    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> getTasks(String email) {
        return taskRepository.findAllByUserEmailOrderByCreatedAtDesc(email).stream()
            .map(TaskResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public TaskResponse getTask(Long id, String email) {
        return TaskResponse.from(ownedTask(id, email));
    }

    @Transactional
    public TaskResponse createTask(TaskRequest request, String email) {
        var user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Unauthorized"));
        Task task = new Task(request.title().trim(), request.description(), request.category(),
            request.priority(), request.status(), request.deadline(), user);
        return TaskResponse.from(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse updateTask(Long id, TaskRequest request, String email) {
        Task task = ownedTask(id, email);
        task.update(request.title().trim(), request.description(), request.category(),
            request.priority(), request.status(), request.deadline());
        return TaskResponse.from(taskRepository.save(task));
    }

    @Transactional
    public ApiMessage deleteTask(Long id, String email) {
        Task task = ownedTask(id, email);
        taskRepository.delete(task);
        return new ApiMessage(true, "Task deleted successfully");
    }

    @Transactional(readOnly = true)
    public TaskStatistics getStatistics(String email) {
        long total = taskRepository.countByUserEmail(email);
        long pending = taskRepository.countByUserEmailAndStatus(email, "PENDING");
        long inProgress = taskRepository.countByUserEmailAndStatus(email, "IN_PROGRESS");
        long completed = taskRepository.countByUserEmailAndStatus(email, "COMPLETED");
        int completionPercentage = total == 0 ? 0 : (int) Math.round((completed * 100.0) / total);
        return new TaskStatistics(total, pending, inProgress, completed, completionPercentage);
    }

    private Task ownedTask(Long id, String email) {
        return taskRepository.findByIdAndUserEmail(id, email)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Task not found"));
    }
}
