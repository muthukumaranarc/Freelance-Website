package com.muthu.Freelance.backend.repository;

import com.muthu.Freelance.backend.model.Project;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends MongoRepository<Project, String> {

    List<Project> findByActiveTrueOrderByDisplayOrderAsc();

    List<Project> findAllByOrderByDisplayOrderAsc();
}
