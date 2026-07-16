package com.muthu.Freelance.backend.repository;

import com.muthu.Freelance.backend.model.About;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AboutRepository extends MongoRepository<About, String> {
}
