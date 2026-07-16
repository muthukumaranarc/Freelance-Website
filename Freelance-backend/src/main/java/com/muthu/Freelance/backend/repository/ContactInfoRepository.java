package com.muthu.Freelance.backend.repository;

import com.muthu.Freelance.backend.model.ContactInfo;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactInfoRepository extends MongoRepository<ContactInfo, String> {
}
