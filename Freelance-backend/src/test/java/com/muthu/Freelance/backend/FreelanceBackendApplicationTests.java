package com.muthu.Freelance.backend;

import com.mongodb.client.MongoClient;
import com.muthu.Freelance.backend.config.DatabaseSeeder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
        "spring.mongodb.uri=mongodb://127.0.0.1:27017/isolated_test",
        "app.admin.password=test-only",
        "app.jwt.secret=test-only-application-context-key-for-local-mocks"
})
class FreelanceBackendApplicationTests {

    // Do not open a database connection or write seed data in a context smoke test.
    @MockitoBean
    MongoClient client;

    @MockitoBean
    DatabaseSeeder seeder;

    @Test
    void contextLoads() {
    }

}
