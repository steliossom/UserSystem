package stelios.project.userSystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import stelios.project.userSystem.entity.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByUsernameAndIdNot(String username, Long id);
    boolean existsByEmailAndIdNot(String email, Long id);
    Optional<User> findByUsername(String username);
    User findByVerificationToken(String token);
}
