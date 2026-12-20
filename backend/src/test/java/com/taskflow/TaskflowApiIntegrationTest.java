package com.taskflow;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.taskflow.task.TaskRepository;
import com.taskflow.user.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class TaskflowApiIntegrationTest {
    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private TaskRepository taskRepository;
    @Autowired private UserRepository userRepository;

    @BeforeEach
    void clearDatabase() {
        taskRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void registrationAndLoginReturnTokenWithoutPassword() throws Exception {
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"fullName":"Alex Student","email":"alex@example.com","password":"password123"}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.success", is(true)));

        String response = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"alex@example.com","password":"password123"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").isNotEmpty())
            .andExpect(jsonPath("$.user.email", is("alex@example.com")))
            .andReturn().getResponse().getContentAsString();

        JsonNode body = objectMapper.readTree(response);
        org.junit.jupiter.api.Assertions.assertFalse(body.has("password"));
        org.junit.jupiter.api.Assertions.assertFalse(body.get("user").has("password"));
    }

    @Test
    void taskEndpointsRequireAuthAndOnlyExposeOwnedTasks() throws Exception {
        mockMvc.perform(get("/api/tasks"))
            .andExpect(status().isUnauthorized());

        String ownerToken = registerAndLogin("owner@example.com");
        String anotherToken = registerAndLogin("other@example.com");
        String task = """
            {"title":"Prepare assignment","description":"Draft report","category":"COLLEGE",
             "priority":"HIGH","status":"PENDING","deadline":"2027-01-15"}
            """;

        String taskResponse = mockMvc.perform(post("/api/tasks")
                .header("Authorization", "Bearer " + ownerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(task))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title", is("Prepare assignment")))
            .andReturn().getResponse().getContentAsString();
        long taskId = objectMapper.readTree(taskResponse).get("id").asLong();

        mockMvc.perform(get("/api/tasks")
                .header("Authorization", "Bearer " + anotherToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()", is(0)));

        mockMvc.perform(get("/api/tasks/{id}", taskId)
                .header("Authorization", "Bearer " + anotherToken))
            .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/tasks/statistics")
                .header("Authorization", "Bearer " + ownerToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total", is(1)))
            .andExpect(jsonPath("$.pending", is(1)));
    }

    @Test
    void taskCreationRejectsUnsupportedStatus() throws Exception {
        String token = registerAndLogin("validation@example.com");
        mockMvc.perform(post("/api/tasks")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Invalid task","description":"","category":"COLLEGE",
                     "priority":"HIGH","status":"DONE","deadline":"2027-01-15"}
                    """))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.success", is(false)));
    }

    private String registerAndLogin(String email) throws Exception {
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"fullName":"TaskFlow User","email":"%s","password":"password123"}
                    """.formatted(email)))
            .andExpect(status().isCreated());

        String response = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"%s","password":"password123"}
                    """.formatted(email)))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        return objectMapper.readTree(response).get("token").asText();
    }
}
